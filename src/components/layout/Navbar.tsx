"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CloudLogo from "@/components/brand/CloudLogo";
import {
  STATE_NAV_ITEMS,
  CITY_NAV_ITEMS,
  CITY_SERVICE_NAV_ITEMS
} from "@/lib/nav-data";
import {
  Menu,
  X,
  ChevronDown,
  Code2,
  TrendingUp,
  Smartphone,
  Palette,
  ShoppingBag,
  Puzzle,
  ArrowRight,
  Cloud,
  MapPin,
  Database
} from "lucide-react";

type MegaMenuKey = "services" | "locations" | null;
type MobileSectionKey = "services" | "states" | "city-services" | null;

const REGIONS = [
  "All",
  "West Coast",
  "Northeast",
  "South",
  "Midwest",
  "Mountain West",
  "Pacific"
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<MegaMenuKey>(null);
  const [mobileSection, setMobileSection] = useState<MobileSectionKey>("services");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [selectedCitySlug, setSelectedCitySlug] = useState<string>(CITY_NAV_ITEMS[0].slug);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const servicesButtonRef = useRef<HTMLButtonElement | null>(null);
  const locationsButtonRef = useRef<HTMLButtonElement | null>(null);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
    setActiveMega(null);
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!activeMega && !isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const prevMega = activeMega;
        setActiveMega(null);
        setIsOpen(false);
        if (prevMega === "services") servicesButtonRef.current?.focus();
        if (prevMega === "locations") locationsButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMega(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [activeMega, isOpen]);

  const closeAllMenus = () => {
    setActiveMega(null);
    setIsOpen(false);
  };

  const filteredStates = useMemo(() => {
    if (selectedRegion === "All") return STATE_NAV_ITEMS;
    return STATE_NAV_ITEMS.filter((s) => s.region === selectedRegion);
  }, [selectedRegion]);

  const activeCity = useMemo(() => {
    return (
      CITY_NAV_ITEMS.find((c) => c.slug === selectedCitySlug) || CITY_NAV_ITEMS[0]
    );
  }, [selectedCitySlug]);

  const navLinks = [
    { label: "Salesforce", href: "/salesforce/" },
    { label: "Work", href: "/portfolio/" },
    { label: "Process", href: "/process/" },
    { label: "Blog", href: "/blog/" },
    { label: "About", href: "/about/" }
  ];

  const servicesMenu = [
    {
      title: "Website Development",
      desc: "Fast Next.js websites and headless CMS architectures",
      href: "/services/website-development/",
      icon: Code2
    },
    {
      title: "Shopify & BigCommerce",
      desc: "Custom storefronts, OS 2.0 themes and multi-storefronts",
      href: "/services/shopify-bigcommerce-development/",
      icon: ShoppingBag
    },
    {
      title: "Salesforce Consulting",
      desc: "Apex, LWC, Flows, CPQ and MuleSoft integrations",
      href: "/salesforce/",
      icon: Database
    },
    {
      title: "Technical SEO & Speed",
      desc: "Topical clusters, Core Web Vitals, and structured data",
      href: "/services/seo/",
      icon: TrendingUp
    },
    {
      title: "Cloud & DevOps",
      desc: "AWS, GCP, Terraform IaC and CI/CD delivery pipelines",
      href: "/services/cloud-devops/",
      icon: Cloud
    },
    {
      title: "iOS App Development",
      desc: "Native Swift 6 & SwiftUI applications",
      href: "/services/ios-app-development/",
      icon: Smartphone
    },
    {
      title: "Android App Development",
      desc: "Native Kotlin & Jetpack Compose builds",
      href: "/services/android-app-development/",
      icon: Smartphone
    },
    {
      title: "Cross-Platform Apps",
      desc: "Flutter & React Native single-codebase builds",
      href: "/services/cross-platform-app-development/",
      icon: Code2
    },
    {
      title: "UI/UX & Design Systems",
      desc: "Figma component tokens and accessibility audits",
      href: "/services/ui-ux-design/",
      icon: Palette
    },
    {
      title: "Plugins & Extensions",
      desc: "Custom Chrome MV3 extensions and Shopify apps",
      href: "/services/plugins-extensions-development/",
      icon: Puzzle
    }
  ];

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMega(null)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setActiveMega(null);
        }
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${scrolled || activeMega
        ? "bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-xs py-3.5"
        : "bg-white/90 backdrop-blur-sm py-4 border-b border-[#E2E8F0]/60"
        }`}
    >
      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" onClick={closeAllMenus} className="flex items-center space-x-3 group">
            <CloudLogo className="w-9 h-auto" size={36} priority />
            <div className="flex flex-col">
              <span className="font-serif text-lg font-medium text-[#0F172A] leading-tight group-hover:text-[#2563EB] transition-colors">
                Cloud Consultancy
              </span>
              <span className="hidden sm:block text-[11px] text-[#64748B] font-sans tracking-normal">
                Worldwide Engineering &amp; Cloud Architecture
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center space-x-1 font-sans text-sm"
          >
            {/* Services Mega Menu Trigger */}
            <div onMouseEnter={() => setActiveMega("services")}>
              <button
                ref={servicesButtonRef}
                type="button"
                aria-expanded={activeMega === "services"}
                aria-haspopup="true"
                aria-controls="mega-menu-services"
                onClick={() =>
                  setActiveMega((prev) => (prev === "services" ? null : "services"))
                }
                className={`flex items-center space-x-1 px-3 py-2 rounded-[6px] font-medium transition-colors cursor-pointer ${pathname.startsWith("/services") || activeMega === "services"
                  ? "text-[#2563EB] font-semibold bg-[#EFF6FF]/60"
                  : "text-[#0F172A] hover:text-[#2563EB]"
                  }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 ml-0.5 text-[#64748B] transition-transform duration-200 ${activeMega === "services" ? "rotate-180 text-[#2563EB]" : ""
                    }`}
                />
              </button>
            </div>

            {/* Locations Mega Menu Trigger */}
            <div onMouseEnter={() => setActiveMega("locations")}>
              <button
                ref={locationsButtonRef}
                type="button"
                aria-expanded={activeMega === "locations"}
                aria-haspopup="true"
                aria-controls="mega-menu-locations"
                onClick={() =>
                  setActiveMega((prev) => (prev === "locations" ? null : "locations"))
                }
                className={`flex items-center space-x-1 px-3 py-2 rounded-[6px] font-medium transition-colors cursor-pointer ${pathname.startsWith("/locations") || activeMega === "locations"
                  ? "text-[#2563EB] font-semibold bg-[#EFF6FF]/60"
                  : "text-[#0F172A] hover:text-[#2563EB]"
                  }`}
              >
                <span>Locations</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 ml-0.5 text-[#64748B] transition-transform duration-200 ${activeMega === "locations" ? "rotate-180 text-[#2563EB]" : ""
                    }`}
                />
              </button>
            </div>

            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setActiveMega(null)}
                  onClick={closeAllMenus}
                  className={`px-3 py-2 rounded-[6px] transition-all ${isActive
                    ? "text-[#2563EB] font-semibold bg-[#EFF6FF]/60"
                    : "text-[#0F172A] hover:text-[#2563EB] hover:bg-[#F8FAFC]"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Header CTA */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/contact/"
              onClick={closeAllMenus}
              className="group bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold px-4 py-2.5 rounded-[8px] transition-all inline-flex items-center space-x-1.5 shadow-sm shadow-[#2563EB]/20 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Tell us about your project</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#0F172A] hover:text-[#2563EB] rounded-[6px] border border-[#CBD5E1]"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Compact Mega Menu: Services */}
      {activeMega === "services" && (
        <div
          id="mega-menu-services"
          className="hidden lg:block absolute top-full left-1/2 -translate-x-1/2 w-[min(92vw,920px)] bg-white border border-t-0 border-[#E2E8F0] rounded-b-[10px] shadow-xl z-40"
        >
          <div className="px-5 py-3.5">
            <div className="grid grid-cols-12 gap-4">
              {/* Left: Core Services Grid */}
              <div className="col-span-7 border-r border-[#E2E8F0] pr-4">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E2E8F0]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] font-semibold">
                    Services &amp; Engineering
                  </span>
                  <Link
                    href="/services/"
                    onClick={closeAllMenus}
                    className="text-[11px] text-[#2563EB] hover:underline flex items-center font-semibold"
                  >
                    <span>View all services</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-1">
                  {servicesMenu.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAllMenus}
                        className="flex items-center space-x-2.5 px-2 py-1.5 rounded-[5px] hover:bg-[#F8FAFC] border border-transparent hover:border-[#E2E8F0] transition-colors group"
                      >
                        <div className="p-1 rounded-[5px] bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]/60 shrink-0">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors truncate">
                            {item.title}
                          </div>
                          <div className="text-[10px] text-[#64748B] truncate leading-tight">
                            {item.desc}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Right: Service + Location City Quick Selector */}
              <div className="col-span-5 flex flex-col justify-between bg-[#F8FAFC] rounded-[8px] border border-[#E2E8F0] p-3">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] font-semibold flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-[#2563EB]" />
                      <span>City Quick Links</span>
                    </span>
                    <span className="text-[10px] font-mono text-[#64748B]">
                      {activeCity.shortName}, {activeCity.stateCode}
                    </span>
                  </div>

                  {/* Quick City Picker Pills */}
                  <div
                    role="group"
                    aria-label="Select US city for local service links"
                    className="flex flex-wrap gap-1 mb-2 pb-2 border-b border-[#E2E8F0]"
                  >
                    {CITY_NAV_ITEMS.slice(0, 6).map((city) => (
                      <button
                        key={city.slug}
                        type="button"
                        aria-pressed={activeCity.slug === city.slug}
                        onMouseEnter={() => setSelectedCitySlug(city.slug)}
                        onClick={() => setSelectedCitySlug(city.slug)}
                        className={`px-2 py-0.5 rounded-[4px] text-[10px] font-medium transition-colors cursor-pointer ${activeCity.slug === city.slug
                          ? "bg-[#0F172A] text-white"
                          : "bg-white border border-[#CBD5E1] text-[#334155] hover:border-[#2563EB]"
                          }`}
                      >
                        {city.shortName}
                      </button>
                    ))}
                  </div>

                  {/* All 10 Services for Selected City */}
                  <div className="grid grid-cols-2 gap-1">
                    {CITY_SERVICE_NAV_ITEMS.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/locations/${activeCity.stateSlug}/${activeCity.slug}/${svc.slug}/`}
                        onClick={closeAllMenus}
                        className="px-2 py-1 rounded-[4px] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] text-[11px] font-medium text-[#0F172A] hover:text-[#2563EB] transition-colors flex items-center justify-between"
                      >
                        <span className="truncate">{svc.label}</span>
                        <ArrowRight className="w-2.5 h-2.5 shrink-0 ml-1" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-[#E2E8F0] flex items-center justify-between">
                  <Link
                    href={`/locations/${activeCity.stateSlug}/`}
                    onClick={closeAllMenus}
                    className="text-[11px] font-medium text-[#334155] hover:text-[#2563EB]"
                  >
                    {activeCity.stateCode} State Hub &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Compact Mega Menu: Locations & City-Service Hubs */}
      {activeMega === "locations" && (
        <div
          id="mega-menu-locations"
          className="hidden lg:block absolute top-full left-1/2 -translate-x-1/2 w-[min(92vw,960px)] bg-white border border-t-0 border-[#E2E8F0] rounded-b-[10px] shadow-xl z-40"
        >
          <div className="px-5 py-3.5">
            <div className="grid grid-cols-12 gap-4">
              {/* Left: US State Location Pages */}
              <div className="col-span-5 border-r border-[#E2E8F0] pr-4">
                <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-[#E2E8F0]">
                  <Link
                    href="/locations/"
                    onClick={closeAllMenus}
                    className="text-[11px] text-[#2563EB] hover:underline flex items-center font-semibold"
                  >
                    <span>All US Locations</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>

                {/* Region Filter Chips */}
                <div
                  role="group"
                  aria-label="Filter state locations by US region"
                  className="flex flex-wrap gap-1 mb-2"
                >
                  {REGIONS.map((region) => (
                    <button
                      key={region}
                      type="button"
                      aria-pressed={selectedRegion === region}
                      onClick={() => setSelectedRegion(region)}
                      className={`px-2 py-0.5 rounded-[4px] text-[10px] font-medium transition-colors cursor-pointer ${selectedRegion === region
                        ? "bg-[#0F172A] text-white"
                        : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0F172A]"
                        }`}
                    >
                      {region === "All" ? "All" : region}
                    </button>
                  ))}
                </div>

                {/* State Links Grid */}
                <div className="grid grid-cols-2 gap-1 max-h-[210px] overflow-y-auto pr-1">
                  {filteredStates.map((state) => (
                    <Link
                      key={state.slug}
                      href={`/locations/${state.slug}/`}
                      onClick={closeAllMenus}
                      className="px-2 py-1 rounded-[4px] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#2563EB] text-[11px] text-[#0F172A] hover:text-[#2563EB] transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate font-medium">{state.name}</span>
                      <span className="text-[10px] font-mono text-[#64748B] group-hover:text-[#2563EB] ml-1 shrink-0">
                        {state.stateCode}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right: Major Cities x 10 Services Explorer */}
              <div className="col-span-7">
                <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-[#E2E8F0]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] font-semibold">
                    City + Service Hubs
                  </span>
                  <Link
                    href="/locations/"
                    onClick={closeAllMenus}
                    className="text-[11px] text-[#2563EB] hover:underline flex items-center font-semibold"
                  >
                    <span>Browse all hubs</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>

                <div className="grid grid-cols-12 gap-3 items-stretch">
                  {/* City Selector List */}
                  <div
                    role="group"
                    aria-label="Select US city"
                    className="col-span-5 grid grid-cols-1 gap-1 max-h-[245px] overflow-y-auto pr-1"
                  >
                    {CITY_NAV_ITEMS.map((city) => {
                      const selected = activeCity.slug === city.slug;
                      return (
                        <button
                          key={city.slug}
                          type="button"
                          aria-pressed={selected}
                          onMouseEnter={() => setSelectedCitySlug(city.slug)}
                          onClick={() => setSelectedCitySlug(city.slug)}
                          className={`px-2 py-1 rounded-[4px] text-left text-[11px] transition-colors flex items-center justify-between cursor-pointer ${selected
                            ? "bg-[#0F172A] text-white font-semibold"
                            : "bg-[#F8FAFC] text-[#334155] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                            }`}
                        >
                          <span className="truncate">{city.name}</span>
                          <span
                            className={`text-[10px] font-mono ml-1 shrink-0 ${selected ? "text-[#93C5FD]" : "text-[#64748B]"
                              }`}
                          >
                            {city.stateCode}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* 10 Service Links for Selected City */}
                  <div className="col-span-7 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] p-2.5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-[#E2E8F0]">
                        <div className="text-[11px] font-semibold text-[#0F172A] truncate">
                          Services in {activeCity.name}
                        </div>
                        <Link
                          href={`/locations/${activeCity.stateSlug}/`}
                          onClick={closeAllMenus}
                          className="text-[10px] font-mono font-semibold text-[#2563EB] hover:underline shrink-0 ml-2"
                        >
                          {activeCity.stateCode} Hub &rarr;
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-1">
                        {CITY_SERVICE_NAV_ITEMS.map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/locations/${activeCity.stateSlug}/${activeCity.slug}/${svc.slug}/`}
                            onClick={closeAllMenus}
                            className="px-2 py-1 rounded-[4px] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] text-[11px] font-medium text-[#0F172A] hover:text-[#2563EB] transition-colors flex items-center justify-between group"
                          >
                            <span className="truncate">{svc.label}</span>
                            <ArrowRight className="w-2.5 h-2.5 text-[#94A3B8] group-hover:text-[#2563EB] shrink-0 ml-1" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-navigation-menu"
          className="lg:hidden bg-white border-b border-[#E2E8F0] px-4 pt-3 pb-6 max-h-[85vh] overflow-y-auto shadow-lg"
        >
          <div className="flex flex-col space-y-2">
            {/* Mobile Accordion 1: Services */}
            <div className="border-b border-[#E2E8F0] pb-2">
              <button
                type="button"
                aria-expanded={mobileSection === "services"}
                onClick={() =>
                  setMobileSection((prev) =>
                    prev === "services" ? null : "services"
                  )
                }
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold"
              >
                <span>Services ({servicesMenu.length})</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#64748B] transition-transform ${mobileSection === "services" ? "rotate-180 text-[#2563EB]" : ""
                    }`}
                />
              </button>
              {mobileSection === "services" && (
                <div className="grid grid-cols-1 gap-1 pt-1">
                  <Link
                    href="/services/"
                    onClick={closeAllMenus}
                    className="flex items-center justify-between px-3 py-2 rounded-[6px] text-xs font-semibold text-[#2563EB] bg-[#EFF6FF]/60"
                  >
                    <span>All Services Overview</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                  {servicesMenu.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAllMenus}
                      className="flex items-center justify-between px-3 py-2 rounded-[6px] text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
                    >
                      <span>{item.title}</span>
                      <ArrowRight className="w-3 h-3 text-[#64748B]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Accordion 2: US State Locations */}
            <div className="border-b border-[#E2E8F0] pb-2">
              <button
                type="button"
                aria-expanded={mobileSection === "states"}
                onClick={() =>
                  setMobileSection((prev) => (prev === "states" ? null : "states"))
                }
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold"
              >
                <span>US State Locations ({STATE_NAV_ITEMS.length})</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#64748B] transition-transform ${mobileSection === "states" ? "rotate-180 text-[#2563EB]" : ""
                    }`}
                />
              </button>
              {mobileSection === "states" && (
                <div className="pt-1 space-y-2 px-1">
                  <Link
                    href="/locations/"
                    onClick={closeAllMenus}
                    className="flex items-center justify-between px-3 py-2 rounded-[6px] text-xs font-semibold text-[#2563EB] bg-[#EFF6FF]/60"
                  >
                    <span>Locations Overview &amp; Regional Hubs</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                  <div className="grid grid-cols-2 gap-1.5">
                    {STATE_NAV_ITEMS.map((state) => (
                      <Link
                        key={state.slug}
                        href={`/locations/${state.slug}/`}
                        onClick={closeAllMenus}
                        className="px-2.5 py-2 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-medium text-[#0F172A] flex items-center justify-between"
                      >
                        <span className="truncate">{state.name}</span>
                        <span className="text-[10px] font-mono text-[#64748B] ml-1">
                          {state.stateCode}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Accordion 3: City + Service Hubs */}
            <div className="border-b border-[#E2E8F0] pb-2">
              <button
                type="button"
                aria-expanded={mobileSection === "city-services"}
                onClick={() =>
                  setMobileSection((prev) =>
                    prev === "city-services" ? null : "city-services"
                  )
                }
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold"
              >
                <span>City + Service Hubs</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#64748B] transition-transform ${mobileSection === "city-services"
                    ? "rotate-180 text-[#2563EB]"
                    : ""
                    }`}
                />
              </button>
              {mobileSection === "city-services" && (
                <div className="pt-2 px-2 space-y-2.5">
                  <div>
                    <label
                      htmlFor="mobile-city-selector"
                      className="block text-[11px] font-mono text-[#64748B] mb-1"
                    >
                      Select City
                    </label>
                    <select
                      id="mobile-city-selector"
                      value={activeCity.slug}
                      onChange={(e) => setSelectedCitySlug(e.target.value)}
                      className="w-full px-3 py-2 rounded-[6px] bg-[#F8FAFC] border border-[#CBD5E1] text-xs text-[#0F172A] font-medium"
                    >
                      {CITY_NAV_ITEMS.map((city) => (
                        <option key={city.slug} value={city.slug}>
                          {city.name}, {city.stateCode}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {CITY_SERVICE_NAV_ITEMS.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/locations/${activeCity.stateSlug}/${activeCity.slug}/${svc.slug}/`}
                        onClick={closeAllMenus}
                        className="px-3 py-2 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-medium text-[#0F172A] flex items-center justify-between"
                      >
                        <span>
                          {svc.label} in {activeCity.shortName}
                        </span>
                        <ArrowRight className="w-3 h-3 text-[#64748B]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeAllMenus}
                className="px-3 py-2 text-sm font-medium text-[#0F172A] hover:text-[#2563EB]"
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-3">
              <Link
                href="/contact/"
                onClick={closeAllMenus}
                className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold py-3 px-4 rounded-[6px] flex items-center justify-center space-x-2 transition-colors shadow-sm"
              >
                <span>Tell us about your project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
