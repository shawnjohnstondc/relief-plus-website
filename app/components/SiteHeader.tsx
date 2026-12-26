"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import BrandMark from "./BrandMark";

const pillars = [["Chiropractic", "/chiropractic-adjustments-lafayette"], ["Physical Therapy", "/physical-therapy-lafayette"], ["Regenerative Medicine", "/regenerative-cellular-therapy-lafayette"]] as const;
const treatments = [["Spinal Decompression", "/spinal-decompression-lafayette"], ["Dry Needling", "/dry-needling-lafayette"], ["Class IV Laser Therapy", "/class-iv-laser-therapy-lafayette"], ["Shockwave Therapy", "/shockwave-therapy-lafayette"], ["PRP Therapy", "/prp-therapy-lafayette"], ["Ozone Injection Therapy", "/ozone-injection-therapy-lafayette"], ["Trigger Point Injections", "/trigger-point-injections-lafayette"]] as const;
const conditions = [["Back Pain", "/back-pain-lafayette"], ["Neck Pain", "/neck-pain-lafayette"], ["Sciatica", "/sciatica-treatment-lafayette"], ["Herniated Disc", "/herniated-disc-lafayette"], ["Pinched Nerve", "/pinched-nerve-lafayette"]] as const;

const menus = [
  { label: "Treatments", items: treatments, footer: ["View All Treatments", "/services"] },
  { label: "Conditions", items: conditions, footer: ["View All Conditions", "/conditions-we-treat"] },
] as const;
const desktopLinks = [["About", "/about"], ["Blog", "/blog"], ["Contact", "/contact"]] as const;
const mobileLinks = [["About", "/about"], ["Our Approach", "/our-approach"], ["Team", "/team"], ["FAQ", "/faq-lafayette"], ["Blog", "/blog"], ["Contact", "/contact"]] as const;
type Menu = (typeof menus)[number];

type SubmenuProps = {
  menu: Menu;
  mobile?: boolean;
  currentPath: string;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
};

function Submenu({ menu, mobile, currentPath, open, onToggle, onNavigate }: SubmenuProps) {
  const id = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const panelClass = mobile
    ? `grid transition-[grid-template-rows,opacity] duration-200 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`
    : `nav-dropdown absolute left-1/2 top-full z-50 mt-4 w-64 -translate-x-1/2 rounded-2xl border border-[#12233f]/10 bg-[#f7f5ef] p-3 shadow-xl ${open ? "nav-dropdown-open" : ""}`;

  return (
    <div
      className={mobile ? "border-t border-[#12233f]/10 pt-2" : "relative"}
      onBlur={(event) => {
        if (!mobile && open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          onToggle();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          onToggle();
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className={mobile ? "flex w-full items-center justify-between px-3 py-3 text-left font-semibold" : "cursor-pointer transition hover:text-[#82601f]"}
      >
        {menu.label} <span aria-hidden="true" className={`ml-1 inline-block text-[10px] transition-transform duration-200 ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      <div id={id} inert={!open} aria-hidden={!open} className={panelClass}>
        <div className={mobile ? "overflow-hidden pl-3" : undefined}>
          {menu.items.map(([title, href]) => (
            <Link key={href} href={href} onClick={onNavigate} aria-current={currentPath === href ? "page" : undefined}
              className={mobile ? "block rounded-lg px-3 py-2 text-sm text-[#12233f]/70 hover:bg-white" : "block rounded-xl px-4 py-3 text-sm text-[#12233f]/75 transition hover:bg-white hover:text-[#82601f]"}>
              {title}
            </Link>
          ))}
          <Link href={menu.footer[1]} onClick={onNavigate} aria-current={currentPath === menu.footer[1] ? "page" : undefined}
            className={mobile ? "block px-3 py-3 text-sm font-semibold text-[#82601f]" : "mt-2 block border-t border-[#12233f]/10 px-4 pb-2 pt-4 text-sm font-semibold text-[#12233f] hover:text-[#82601f]"}>
            {menu.footer[0]} →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SiteHeader({ currentPath }: { currentPath: string }) {
  const [activeMenu, setActiveMenu] = useState<Menu | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLElement>(null);
  const panelId = useId();

  function closeAll() {
    setActiveMenu(null);
    setMobileOpen(false);
  }

  function dismissMobile() {
    closeAll();
    mobileButtonRef.current?.focus();
  }

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) closeAll();
    }
    // Keep the scroll lock and open menus in sync with Tailwind's xl breakpoint.
    const desktop = window.matchMedia("(min-width: 80rem)");
    desktop.addEventListener("change", closeAll);
    document.addEventListener("pointerdown", outside);
    return () => {
      desktop.removeEventListener("change", closeAll);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Focus after the newly visible panel has left its inert state.
    const frame = requestAnimationFrame(() => mobilePanelRef.current?.querySelector("a")?.focus());
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  function submenus(mobile: boolean) {
    return menus.map((menu) => (
      <Submenu key={menu.label} menu={menu} mobile={mobile} currentPath={currentPath}
        open={mobile === mobileOpen && activeMenu === menu}
        onToggle={() => setActiveMenu(activeMenu === menu ? null : menu)}
        onNavigate={closeAll} />
    ));
  }

  const mobileLink = "block rounded-xl px-3 py-3 font-semibold hover:bg-white";
  const desktopLink = "transition hover:text-[#82601f]";

  return (
    <header ref={headerRef} className="site-header-safe relative z-50 border-b border-[#12233f]/10 bg-[#f7f5ef]/95 text-[#12233f]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-5 sm:px-6 sm:py-5 lg:px-8">
        <Link href="/" onClick={closeAll} aria-current={currentPath === "/" ? "page" : undefined} className="flex shrink-0 items-center gap-3">
          <BrandMark />
          <span>
            <span className="block font-serif text-2xl tracking-tight">Relief <span className="text-[#b08d3b]">+</span></span>
            <span className="block text-[10px] uppercase tracking-[.22em] text-[#12233f]/70">Lafayette · Carencro</span>
          </span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 text-[13px] font-medium xl:flex">
          <Link className={`${desktopLink} whitespace-nowrap`} href="/new-patients" onClick={closeAll} aria-current={currentPath === "/new-patients" ? "page" : undefined}>New Patients</Link>
          {pillars.map(([title, href]) => (
            <Link key={href} href={href} onClick={closeAll} aria-current={currentPath === href ? "page" : undefined}
              className={`${desktopLink} ${currentPath === href ? "text-[#82601f]" : ""}`}>{title}</Link>
          ))}
          {submenus(false)}
          {desktopLinks.map(([title, href]) => (
            <Link key={href} href={href} onClick={closeAll} aria-current={currentPath === href ? "page" : undefined} className={desktopLink}>{title}</Link>
          ))}
        </nav>
        <a href="tel:+13375654200" className="hidden shrink-0 rounded-full bg-[#12233f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1a3156] sm:block">Call to Schedule</a>
        <div
          className="relative xl:hidden"
          role={mobileOpen ? "dialog" : undefined}
          aria-label={mobileOpen ? "Navigation" : undefined}
          aria-modal={mobileOpen || undefined}
          onKeyDown={(event) => {
            if (!mobileOpen) return;
            if (event.key === "Escape") dismissMobile();
            if (event.key !== "Tab") return;
            const first = mobileButtonRef.current;
            const last = mobilePanelRef.current?.querySelector<HTMLAnchorElement>("a[href^='tel:']");
            if (event.shiftKey && event.target === first) {
              event.preventDefault();
              last?.focus();
            } else if (!event.shiftKey && event.target === last) {
              event.preventDefault();
              first?.focus();
            }
          }}
        >
          <button ref={mobileButtonRef} type="button" aria-expanded={mobileOpen} aria-controls={panelId + "-mobile-panel"}
            onClick={() => { setActiveMenu(null); setMobileOpen(!mobileOpen); }}
            className="rounded-full border border-[#12233f]/15 px-4 py-3 text-sm font-semibold transition-colors hover:border-[#b08d3b]">
            Menu
          </button>
          <button type="button" aria-label="Close navigation" inert={!mobileOpen} tabIndex={-1} onClick={dismissMobile}
            className={`mobile-nav-backdrop fixed inset-0 z-40 xl:hidden ${mobileOpen ? "mobile-nav-backdrop-open" : ""}`} />
          <nav ref={mobilePanelRef} id={panelId + "-mobile-panel"} aria-label="Mobile navigation" aria-hidden={!mobileOpen} inert={!mobileOpen}
            className={`mobile-nav-panel absolute right-0 top-full z-50 mt-3 max-h-[calc(100dvh-7rem)] w-[min(22rem,calc(100vw-3rem))] overflow-y-auto rounded-3xl border border-[#12233f]/10 bg-[#f7f5ef] p-5 shadow-2xl ${mobileOpen ? "mobile-nav-panel-open" : ""}`}>
            <Link href="/new-patients" onClick={closeAll} aria-current={currentPath === "/new-patients" ? "page" : undefined} className={`mb-2 bg-white/65 ${mobileLink}`}>New Patients</Link>
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[.2em] text-[#82601f]">Care Services</p>
            {pillars.map(([title, href]) => (
              <Link key={href} href={href} onClick={closeAll} aria-current={currentPath === href ? "page" : undefined} className={mobileLink}>{title}</Link>
            ))}
            {submenus(true)}
            <div className="mt-2 border-t border-[#12233f]/10 pt-2">
              {mobileLinks.map(([title, href]) => (
                <Link key={href} href={href} onClick={closeAll} aria-current={currentPath === href ? "page" : undefined} className={mobileLink}>{title}</Link>
              ))}
            </div>
            <a href="tel:+13375654200" className="mt-4 block rounded-full bg-[#12233f] px-5 py-4 text-center text-sm font-semibold text-white">Call 337-565-4200</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
