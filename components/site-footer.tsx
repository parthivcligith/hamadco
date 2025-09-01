"use client"
import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="bg-black text-white border-t border-zinc-800" aria-labelledby="site-footer-heading">
      <h2 id="site-footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/placeholder-logo.svg" alt="Hamadco logo" className="h-8 w-auto" />
              <span className="text-lg font-semibold">Hamadco</span>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Two decades of export excellence across five sectors. We deliver quality, precision, and reliability to
              partners worldwide.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-zinc-200">Industries</h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-300">
              <li>
                <Link className="hover:text-green-500 transition-colors" href="/plastics">
                  Plastics
                </Link>
              </li>
              <li>
                <Link className="hover:text-green-500 transition-colors" href="/rubber">
                  Rubber
                </Link>
              </li>
              <li>
                <Link className="hover:text-green-500 transition-colors" href="/electronics">
                  Electronics
                </Link>
              </li>
              <li>
                <Link className="hover:text-green-500 transition-colors" href="/chemicals">
                  Chemicals
                </Link>
              </li>
              <li>
                <Link className="hover:text-green-500 transition-colors" href="/agriculture">
                  Agriculture
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-zinc-200">Company</h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-300">
              <li>
                <Link className="hover:text-green-500 transition-colors" href="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:text-green-500 transition-colors" href="/quality">
                  Quality &amp; Compliance
                </Link>
              </li>
              <li>
                <Link className="hover:text-green-500 transition-colors" href="/logistics">
                  Logistics
                </Link>
              </li>
              <li>
                <Link className="hover:text-green-500 transition-colors" href="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-zinc-200">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-300">
              <li>
                <span className="block">Email: hello@hamadco.com</span>
              </li>
              <li>
                <span className="block">Phone: +971 4 000 0000</span>
              </li>
              <li>
                <span className="block">Dubai, UAE</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-400">© {new Date().getFullYear()} Hamadco. All rights reserved.</p>
          <nav aria-label="Legal links">
            <ul className="flex items-center gap-4 text-xs text-zinc-400">
              <li>
                <Link href="/privacy" className="hover:text-green-500 transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-green-500 transition-colors">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/compliance" className="hover:text-green-500 transition-colors">
                  Compliance
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
