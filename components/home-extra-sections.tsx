import { Globe, ShieldCheck, Ship, CheckCircle2, Factory, Warehouse } from "lucide-react"
import Link from "next/link"

export function HomeExtraSections() {
  return (
    <section aria-label="Additional company information" className="bg-white">
      {/* Export Process */}
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">Our Export Process</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            A proven, compliant workflow that delivers quality on time—every time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-gray-700" />
              <h3 className="font-semibold text-gray-900">Discovery</h3>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              Requirements, specs, and timelines—aligned with regional regulations.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <Factory className="h-5 w-5 text-gray-700" />
              <h3 className="font-semibold text-gray-900">Sourcing</h3>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              Vetted suppliers and materials with full traceability and COAs.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-gray-700" />
              <h3 className="font-semibold text-gray-900">Compliance</h3>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              ISO‑aligned QA, documentation, and export controls handled end‑to‑end.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <Ship className="h-5 w-5 text-gray-700" />
              <h3 className="font-semibold text-gray-900">Logistics</h3>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              Multi‑modal transport, customs, insurance, and last‑mile delivery.
            </p>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
            <p className="text-4xl font-semibold text-gray-900">99.6%</p>
            <p className="mt-2 text-gray-600">On‑time delivery</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
            <p className="text-4xl font-semibold text-gray-900">40+</p>
            <p className="mt-2 text-gray-600">Countries served</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
            <p className="text-4xl font-semibold text-gray-900">200+</p>
            <p className="mt-2 text-gray-600">Partner manufacturers</p>
          </div>
        </div>
      </div>

      {/* Capabilities */}
      <div className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <div className="flex items-center gap-3">
              <Warehouse className="h-5 w-5 text-gray-700" />
              <h3 className="text-lg font-semibold text-gray-900">What we handle</h3>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-600">
              <li>Supplier qualification</li>
              <li>COA & traceability</li>
              <li>Customs documentation</li>
              <li>Dangerous goods handling</li>
              <li>Cold‑chain logistics</li>
              <li>Post‑shipment support</li>
            </ul>
            <Link href="/contact" className="mt-4 inline-block text-sm text-gray-800 underline underline-offset-4">
              Talk to an expert →
            </Link>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-gray-700" />
              <h3 className="text-lg font-semibold text-gray-900">Assurance</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li>Material conformity by batch</li>
              <li>Independent lab testing on request</li>
              <li>Full insurance and shipment visibility</li>
              <li>Escalation paths and SLAs</li>
            </ul>
            <Link href="/quality" className="mt-4 inline-block text-sm text-gray-800 underline underline-offset-4">
              Read about our QA →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
