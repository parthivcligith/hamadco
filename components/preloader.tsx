"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export default function Preloader() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate progressive loading up to 90%
    let raf: number | null = null
    let start: number | null = null

    const step = (ts: number) => {
      if (!start) start = ts
      const elapsed = ts - start
      // Ease towards 90% over ~1.5s
      const target = Math.min(90, Math.round((elapsed / 1500) * 90))
      setProgress((prev) => (prev < target ? target : prev))
      if (target < 90 && visible) {
        raf = requestAnimationFrame(step)
      }
    }
    raf = requestAnimationFrame(step)

    const onLoad = () => {
      // Complete to 100% and fade out
      setProgress(100)
      const timeout = setTimeout(() => setVisible(false), 300)
      return () => clearTimeout(timeout)
    }

    // Fallback: hide after 3.5s if onload is delayed
    const failSafe = setTimeout(() => {
      setProgress(100)
      setVisible(false)
    }, 3500)

    window.addEventListener("load", onLoad, { once: true })

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener("load", onLoad)
      clearTimeout(failSafe)
    }
  }, [visible])

  // Lock scroll while visible
  useEffect(() => {
    if (!visible) return
    const original = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = original
    }
  }, [visible])

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "fixed inset-0 z-[70] flex items-center justify-center bg-white transition-opacity duration-300",
        visible ? "opacity-100" : "opacity-0 pointer-events-none",
      )}
    >
      {/* Center content: logo, small video, then progress */}
      <div className="relative z-10 mx-auto w-full max-w-sm px-6">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <img src="/black-and-white-minimalist-logo-mark.png" alt="Hamadco logo" className="h-10 w-auto" />

          {/* Small inline video above progress bar */}
          <div className="w-full overflow-hidden rounded-md shadow aspect-video">
            <video
              className="h-full w-full object-cover grayscale"
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Recording%202025-09-02%20005427-T5PdzSmdtk9KwFjHthNh0pdbIaN62k.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          </div>

          {/* Progress bar */}
          <div className="w-full rounded-full bg-gray-200">
            <div
              className="h-2 rounded-full bg-gray-900 transition-all duration-300"
              style={{ width: `${progress}%` }}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              role="progressbar"
            />
          </div>

          {/* Percentage text (sr-only for accessibility) */}
          <span className="sr-only">Loading {progress}%</span>
        </div>
      </div>
    </div>
  )
}
