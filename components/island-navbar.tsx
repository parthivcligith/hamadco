"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/medical", label: "Medical" },
  { href: "/plastics", label: "Plastics" },
  { href: "/rubber", label: "Rubber" },
  { href: "/electronics", label: "Electronics" },
  { href: "/chemicals", label: "Chemicals" },
]

export default function IslandNavbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close the menu on route change
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)")
    // Ensure closed if already desktop on mount
    if (mql.matches) setOpen(false)
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false)
    }
    mql.addEventListener("change", handler)
    return () => mql.removeEventListener("change", handler)
  }, [])

  // Lock body scroll when mobile menu is open and enable Escape to close
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow
      document.body.style.overflow = "hidden"
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false)
      }
      document.addEventListener("keydown", onKey)
      return () => {
        document.body.style.overflow = original
        document.removeEventListener("keydown", onKey)
      }
    }
  }, [open])

  return (
    <>
      <div className="fixed inset-x-0 top-2 sm:top-4 z-50 flex justify-center px-3 sm:px-4">
        <div
          className={cn(
            "relative flex w-full max-w-4xl items-center justify-between",
            "rounded-full border bg-white/70 backdrop-blur-md",
            "border-white/60 shadow-[0_10px_30px_-12px_rgba(10,37,64,.25)]",
            "px-3 py-2 transition-all duration-300",
            scrolled ? "scale-[.98] bg-white/80" : "scale-100",
          )}
        >
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold text-gray-900">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gray-900 text-white">H</span>
            <span className="hidden sm:inline">Hamadco</span>
          </Link>

          {/* Desktop links */}
          <nav role="navigation" aria-label="Primary" className="mx-1 hidden md:flex items-center gap-1">
            {links.map((l) => {
              const active = pathname === l.href
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    "text-gray-700 hover:text-gray-900",
                  )}
                >
                  <span className="relative z-10">{l.label}</span>
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-0 rounded-full transition-all duration-300",
                      active ? "bg-gray-900/10" : "bg-transparent",
                    )}
                  />
                </Link>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/#contact"
            className={cn(
              "group hidden md:inline-flex items-center gap-2 rounded-full border border-gray-900/10 bg-gray-900 text-white",
              "px-4 py-2 text-sm font-medium shadow-sm transition-all duration-300",
              "hover:shadow-md hover:translate-y-[-1px]",
            )}
          >
            <span>Get Quote</span>
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>

          {/* Mobile hamburger */}
          <button
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-900/10 bg-white/60 text-gray-900"
          >
            <svg
              viewBox="0 0 24 24"
              className={cn("h-5 w-5 transition-transform duration-300", open ? "rotate-90" : "rotate-0")}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile overlay menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal={open ? "true" : "false"}
        aria-hidden={open ? "false" : "true"}
        className={cn(
          "fixed inset-0 md:hidden transition-all duration-300 z-[60]",
          open ? "pointer-events-auto opacity-100 visible" : "hidden pointer-events-none opacity-0 invisible",
        )}
      >
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        {/* Panel */}
        <div
          className={cn(
            "absolute inset-x-4 top-16 rounded-2xl bg-white shadow-xl border border-gray-200 z-[61]",
            "transition-transform transition-opacity duration-300",
            open ? "translate-y-0 opacity-100 visible" : "-translate-y-2 opacity-0 invisible pointer-events-none",
          )}
        >
          <div className="px-5 py-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-900">Menu</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="h-8 w-8 grid place-items-center rounded-full hover:bg-gray-100"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M6 18L18 6" />
                </svg>
              </button>
            </div>
            <div className="mt-2 h-px bg-gray-100" />
            <nav className="flex flex-col py-2">
              {links.map((l, idx) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="stagger-fade rounded-xl px-3 py-3 text-base font-medium text-gray-800 hover:bg-gray-50"
                  style={{ ["--delay" as any]: `${80 + idx * 60}ms` }}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                className="stagger-fade mt-2 inline-flex items-center justify-center rounded-xl bg-gray-900 px-4 py-3 text-white"
                style={{ ["--delay" as any]: `${80 + links.length * 60}ms` }}
              >
                Get Quote
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </>
  )
}
