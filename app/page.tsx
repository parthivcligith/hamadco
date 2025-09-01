import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Stethoscope, Package, Wrench, Zap, Beaker, Download, Mail, Phone, MapPin } from "lucide-react"
import CategoryTiles from "@/components/category-tiles"
import { HomeExtraSections } from "@/components/home-extra-sections"

export default function LandingPage() {
  // Convert icons to string names and handle them in the CategoryTiles component
  const productCategories = [
    {
      title: "Medical Devices",
      description: "Precision surgical instruments & diagnostic equipment",
      iconName: "Stethoscope",
      href: "/medical",
      image: "/medical-devices-surgical-instruments.png",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Plastics & Polymers",
      description: "High-grade industrial & medical plastic components",
      iconName: "Package",
      href: "/plastics",
      image: "/medical-plastic-components-tubes.png",
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Rubber Products",
      description: "Premium rubber compounds & industrial seals",
      iconName: "Wrench",
      href: "/rubber",
      image: "/industrial-rubber-seals-gaskets.png",
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Electronics & Components",
      description: "Advanced electronic components & assemblies",
      iconName: "Zap",
      href: "/electronics",
      image: "/electronic-components-circuit-boards.png",
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Chemical Products",
      description: "Industrial chemicals & pharmaceutical compounds",
      iconName: "Beaker",
      href: "/chemicals",
      image: "/chemical-laboratory-bottles-compounds.png",
      color: "bg-red-50 text-red-600",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-[#0a0f1a] text-white py-24 md:py-32">
        {/* Background: blurred world-map/trade with slow pan/zoom */}
        <img
          src="/images/world-map-blur.png"
          alt="Global trade world map background"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 grayscale animate-slow-pan-zoom"
          crossOrigin="anonymous"
        />
        {/* Gradient overlay for depth and readability */}
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(14,165,233,.18),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,.35),rgba(0,0,0,.65))]" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-sm font-medium text-white/70 animate-fade-up" style={{ ["--delay" as any]: "0ms" }}>
              International Export Specialists
            </p>
            <h1
              className="mt-4 text-4xl md:text-6xl font-semibold leading-tight text-balance animate-fade-up"
              style={{ ["--delay" as any]: "120ms" }}
            >
              World‑Class Exports. Seamless Compliance.
            </h1>
            <p
              className="mt-4 text-base md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed text-pretty animate-fade-up"
              style={{ ["--delay" as any]: "220ms" }}
            >
              Medical, Plastics, Rubber, Electronics, and Chemicals — one trusted partner for end‑to‑end export
              delivery.
            </p>

            {/* CTAs */}
            <div
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 animate-fade-up"
              style={{ ["--delay" as any]: "320ms" }}
            >
              <a
                href="#categories"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium
                           bg-gray-900 text-white border border-white/10 shadow-sm transition-all duration-200
                           hover:scale-105 hover:shadow-[0_0_0_3px_rgba(212,175,55,.35)]"
              >
                Explore Products
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium
                           border border-white/40 text-white/95 bg-white/0 backdrop-blur
                           transition-all duration-200 hover:scale-105 hover:shadow-[0_0_20px_rgba(212,175,55,.35)]"
              >
                Get a Quote
              </a>
            </div>
          </div>

          {/* Keep functionality: category tiles below hero */}
          <div id="categories" className="mt-12 md:mt-16">
            <CategoryTiles categories={productCategories} />
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 items-stretch gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-semibold text-gray-900 mb-6">Two decades of export excellence</h2>
              <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto md:mx-0 text-pretty">
                Hamadco has been at the forefront of international trade across five specialized sectors. Our commitment
                to quality, precision, and reliability has made us a trusted partner for businesses worldwide.
              </p>
            </div>

            <div className="w-full md:h-full">
              <video
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Recording%202025-09-01%20142553-mEQjyfTzq3UJzyhpXEWMaxgLekdNca.mp4"
                className="w-full h-full rounded-2xl shadow-lg ring-1 ring-gray-200/60 filter grayscale object-cover"
                style={{ aspectRatio: "16/9" }}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Ecommerce order fulfillment automation video"
                crossOrigin="anonymous"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-900 mb-6">Market insights & reports</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Stay informed with our latest market analysis and industry reports.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Medical Device Export Market Analysis 2024",
                description: "Comprehensive analysis of global medical device export trends and growth projections.",
                date: "March 2024",
                pages: "52 pages",
              },
              {
                title: "Industrial Plastics & Rubber Trade Guide",
                description:
                  "Detailed overview of international standards and compliance requirements for polymer exports.",
                date: "February 2024",
                pages: "38 pages",
              },
            ].map((report, index) => (
              <Card
                key={index}
                className="border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 bg-white rounded-2xl"
              >
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 text-balance">{report.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6 text-pretty">{report.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      <p className="font-medium">{report.date}</p>
                      <p>{report.pages}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700 rounded-lg px-4 bg-transparent"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Insert additional unique sections before contact */}
      <HomeExtraSections />

      <section id="contact" className="py-24 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-semibold mb-6">Ready to get started?</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto leading-relaxed text-gray-300 text-pretty">
            Connect with our export specialists to discuss your requirements and discover how Hamadco can serve your
            global sourcing needs.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
            <div className="flex items-center text-gray-300">
              <Mail className="w-5 h-5 mr-3 text-gray-400" />
              <span>exports@hamadco.com</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Phone className="w-5 h-5 mr-3 text-gray-400" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center text-gray-300">
              <MapPin className="w-5 h-5 mr-3 text-gray-400" />
              <span>Dubai, UAE</span>
            </div>
          </div>

          <Button
            size="lg"
            className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 text-base font-medium rounded-xl transition-all duration-200"
          >
            Get in Touch
          </Button>
        </div>
      </section>
    </div>
  )
}
