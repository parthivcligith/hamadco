"use client"

import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { useIsMobile } from "@/hooks/use-mobile"

type Category = {
  title: string
  href: string
  imageAlt: string
  img: string
  blurb?: string
}

const defaultCategories: Category[] = [
  {
    title: "Medical",
    href: "/medical",
    imageAlt: "Modern medical facility",
    img: "/medical-devices-surgical-instruments.png",
    blurb: "Pharma, devices, consumables",
  },
  {
    title: "Plastics",
    href: "/plastics",
    imageAlt: "Industrial plastic components",
    img: "/medical-plastic-components-tubes.png",
    blurb: "Polymers, packaging, parts",
  },
  {
    title: "Rubber",
    href: "/rubber",
    imageAlt: "Rubber seals and gaskets",
    img: "/industrial-rubber-seals-gaskets.png",
    blurb: "Seals, hoses, dampeners",
  },
  {
    title: "Electronics",
    href: "/electronics",
    imageAlt: "Electronics components",
    img: "/electronic-components-circuit-boards.png",
    blurb: "Sensors, power, control",
  },
  {
    title: "Chemicals",
    href: "/chemicals",
    imageAlt: "Chemical laboratory bottles",
    img: "/chemical-laboratory-bottles-compounds.png",
    blurb: "Solvents, reagents, specialty",
  },
]

export default function CategoryTiles({
  categories = defaultCategories,
  className,
}: {
  categories?: Category[]
  className?: string
}) {
  const [active, setActive] = useState<number | null>(null)
  const isMobile = useIsMobile()

  if (isMobile) {
    return (
      <div className={cn("grid grid-cols-2 gap-3", className)}>
        {categories.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            aria-label={`${c.title} exports`}
            className={cn(
              "relative isolate overflow-hidden rounded-xl group",
              "min-h-[140px] shadow-sm hover:shadow-md transition-shadow duration-200",
            )}
          >
            <img
              src={c.img || "/placeholder.svg?height=280&width=420&query=export%20category"}
              alt={c.imageAlt}
              className="absolute inset-0 h-full w-full object-cover filter grayscale"
              crossOrigin="anonymous"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-3">
              <h3 className="text-white text-sm font-semibold tracking-tight">{c.title}</h3>
              {c.blurb ? <p className="mt-0.5 text-white/85 text-[12px] leading-5">{c.blurb}</p> : null}
              <div className="mt-2 w-fit rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] text-white/90 backdrop-blur">
                Explore
              </div>
            </div>
          </Link>
        ))}
      </div>
    )
  }

  return (
    <div
      className={cn("group relative mx-auto flex w-full max-w-7xl items-stretch gap-4", "rounded-3xl", className)}
      onMouseLeave={() => setActive(null)}
    >
      {categories.map((c, i) => {
        const isActive = active === i
        const someoneActive = active !== null

        return (
          <Link
            key={c.title}
            href={c.href}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            onTouchStart={() => setActive(i)}
            aria-label={`${c.title} exports`}
            className={cn(
              "relative isolate overflow-hidden rounded-2xl group", // add group for hover-controlled grayscale
              "transition-[flex,transform,box-shadow] duration-300 ease-out",
              "shadow-sm hover:shadow-lg focus-visible:shadow-lg",
              "flex-1",
              someoneActive ? (isActive ? "flex-[2]" : "flex-[0.7]") : "flex-1",
              "min-h-[320px] md:h-[420px]",
            )}
          >
            {/* Background image */}
            <img
              src={c.img || "/placeholder.svg?height=420&width=720&query=export%20category"}
              alt={c.imageAlt}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-transform duration-300 filter grayscale group-hover:grayscale-0",
                isActive ? "scale-[1.05]" : "scale-100",
              )}
              crossOrigin="anonymous"
            />
            {/* Darken overlay for readability */}
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300",
                isActive ? "opacity-100" : "opacity-90",
              )}
            />
            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <h3 className="text-white text-xl md:text-2xl font-semibold tracking-tight drop-shadow">{c.title}</h3>
              <p
                className={cn(
                  "mt-1 text-white/85 text-sm md:text-base transition-opacity duration-300",
                  isActive ? "opacity-100" : "opacity-80",
                )}
              >
                {c.blurb}
              </p>

              <div
                className={cn(
                  "mt-3 w-fit rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/90 backdrop-blur",
                  "transition-all duration-300",
                  isActive ? "translate-x-0 opacity-100" : "translate-x-[-4px] opacity-90",
                )}
              >
                Explore
              </div>
            </div>

            {/* Gold hover ring accent */}
            <div
              className={cn(
                "pointer-events-none absolute inset-0 rounded-2xl ring-0 transition duration-300",
                isActive ? "ring-4 ring-amber-400/60" : "ring-0",
              )}
            />
          </Link>
        )
      })}
    </div>
  )
}
