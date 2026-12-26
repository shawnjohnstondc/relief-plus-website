import { describe, expect, it } from "vitest";
import { clinicMap, directions } from "./clinic-maps";
import { medicalBusinessJsonLd, siteConfig } from "./seo";

describe("Lafayette street-address listing", () => {
  const { streetAddress, addressLocality, addressRegion, postalCode } = siteConfig.address;
  const address = `${streetAddress}, ${addressLocality}, ${addressRegion} ${postalCode}`;

  it("pairs the visible address with the verified destination in directions and structured data", () => {
    expect(medicalBusinessJsonLd.hasMap).toBe(clinicMap);
    for (const [url, field] of [[directions, "destination"], [clinicMap, "query"]]) {
      const link = new URL(url);
      expect(link.origin).toBe("https://www.google.com");
      expect(link.searchParams.get("api")).toBe("1");
      expect(link.searchParams.get(field)).toBe(address);
      expect(link.searchParams.get(field + "_place_id")).toBe("ChIJM60gEg2aJIYRrCeUZJLzscI");
    }
  });
});
