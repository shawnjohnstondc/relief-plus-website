import { AsyncLocalStorage } from "node:async_hooks";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import nextConfig from "../next.config";

// Next normally installs this global when its server starts.
beforeAll(() => vi.stubGlobal("AsyncLocalStorage", AsyncLocalStorage));
afterAll(() => vi.unstubAllGlobals());
afterEach(() => vi.unstubAllEnvs());

async function headersFor(path: string) {
  const { unstable_getResponseFromNextConfig } = await import("next/experimental/testing/server");
  const { headers } = await unstable_getResponseFromNextConfig({
    url: `https://myreliefplus.com${path}`,
    nextConfig,
  });
  return headers;
}

describe("browser security headers", () => {
  it.each(["/", "/contact", "/blog/team"])("hardens cached public pages at %s", async (path) => {
    vi.stubEnv("LEGACY_PUBLIC_ORIGIN", undefined);
    vi.stubEnv("NODE_ENV", "production");
    const headers = await headersFor(path);
    const directives = headers.get("content-security-policy")?.split("; ");
    expect(directives).toEqual(expect.arrayContaining([
      "base-uri 'none'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "script-src 'self' 'unsafe-inline'",
      "script-src-attr 'none'",
    ]));
    expect(headers.has("cache-control")).toBe(false);
    expect(headers.has("content-security-policy-report-only")).toBe(false);
  });

  it.each(["/time-card", "/time-card/admin"])("keeps staff policy at %s", async (path) => {
    const headers = await headersFor(path);
    const csp = headers.get("content-security-policy");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).not.toContain("script-src-attr");
    expect(headers.get("referrer-policy")).toBe("same-origin");
    expect(headers.get("cache-control")).toContain("private, no-store");
    expect(headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it.each(["/dashboard", "/dashboard/overview"])("leaves %s to its own policy", async (path) => {
    expect((await headersFor(path)).has("content-security-policy")).toBe(false);
  });

  it("preserves the policy for externally hosted legacy pages", async () => {
    vi.stubEnv("LEGACY_PUBLIC_ORIGIN", "https://legacy.example.org");
    const headers = await headersFor("/blog/team");
    expect(headers.get("content-security-policy")).toBe("frame-ancestors 'none'; object-src 'none'");
  });
});
