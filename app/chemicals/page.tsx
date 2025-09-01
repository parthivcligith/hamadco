import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, CheckCircle, Download, Mail, Phone, MapPin, Beaker } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ChemicalsPage() {
  const chemicalProducts = [
    {
      title: "Industrial Solvents",
      description: "High-purity solvents for industrial and laboratory applications",
      image: "/industrial-chemical-solvents.png",
      specifications: ["99.9% purity grade", "Low moisture content", "Batch-to-batch consistency"],
    },
    {
      title: "Specialty Polymers",
      description: "Advanced polymer compounds for specialized applications",
      image: "/specialty-polymer-compounds.png",
      specifications: ["Custom molecular weights", "Thermal stability", "Chemical resistance"],
    },
    {
      title: "Laboratory Reagents",
      description: "Analytical grade chemicals for research and testing",
      image: "/laboratory-reagent-chemicals.png",
      specifications: ["ACS reagent grade", "Certificate of analysis", "Traceable standards"],
    },
    {
      title: "Process Chemicals",
      description: "Industrial chemicals for manufacturing processes",
      image: "/industrial-process-chemicals.png",
      specifications: ["Bulk quantities available", "Technical support", "Custom formulations"],
    },
    {
      title: "Fine Chemicals",
      description: "High-value specialty chemicals for pharmaceutical use",
      image: "/fine-specialty-chemicals.png",
      specifications: ["GMP manufacturing", "Regulatory compliance", "API intermediates"],
    },
    {
      title: "Pharmaceutical Compounds",
      description: "Active pharmaceutical ingredients and excipients",
      image: "/chemical-laboratory-bottles-compounds.png",
      specifications: ["USP/EP standards", "DMF support", "Stability data"],
    },
  ]

  const qualityFeatures = [
    "ISO 9001:2015 certified facilities",
    "Advanced analytical testing",
    "Regulatory compliance support",
    "Cold chain logistics",
    "Hazmat certified shipping",
    "Technical documentation",
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
                <ArrowLeft className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Back to Home</span>
              </Link>
              <div className="w-px h-6 bg-gray-300"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                  <Beaker className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Chemical Products</h1>
                  <p className="text-xs text-gray-500 font-medium">Industrial & Pharmaceutical</p>
                </div>
              </div>
            </div>
            <Button className="bg-gray-900 hover:bg-gray-800 text-white rounded-lg px-6 py-2 text-sm font-medium">
              Request Quote
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-red-50 text-red-700 border-red-200 rounded-full px-4 py-2 mb-6">
                Premium Chemicals
              </Badge>
              <h1 className="text-5xl font-semibold text-gray-900 mb-6 leading-tight">
                High-quality chemical products for industry and research
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                From industrial solvents to pharmaceutical compounds, our chemical products meet the highest purity and
                quality standards for critical applications worldwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-base font-medium rounded-xl"
                >
                  View Chemical Catalog
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700 px-8 py-4 text-base font-medium rounded-xl bg-transparent"
                >
                  Safety Data Sheets
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/chemical-laboratory-bottles-compounds.png"
                alt="Chemical laboratory bottles and compounds"
                width={600}
                height={500}
                className="w-full h-auto rounded-2xl shadow-lg filter grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Portfolio */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-900 mb-6">Complete chemical portfolio</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive range of chemical products designed for industrial processes, research applications, and
              pharmaceutical manufacturing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {chemicalProducts.map((product, index) => (
              <Card
                key={index}
                className="border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 bg-white rounded-2xl overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover filter grayscale"
                    />
                    <Badge className="absolute top-4 right-4 bg-white/90 text-gray-700 border-0 rounded-full">
                      Analytical Grade
                    </Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{product.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{product.description}</p>
                    <div className="space-y-2 mb-6">
                      {product.specifications.map((spec, specIndex) => (
                        <div key={specIndex} className="flex items-start text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      className="w-full border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700 rounded-lg bg-transparent"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-semibold text-gray-900 mb-6">Uncompromising quality standards</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Our chemical products undergo rigorous quality control and testing procedures to ensure they meet the
                highest industry standards for purity, consistency, and safety.
              </p>
              <div className="grid gap-4">
                {qualityFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Technical Documentation</h3>
              <div className="space-y-4">
                {[
                  { title: "Safety Data Sheets", pages: "Multiple", type: "PDF" },
                  { title: "Certificate of Analysis", pages: "Per batch", type: "PDF" },
                  { title: "Regulatory Compliance", pages: "18 pages", type: "PDF" },
                ].map((doc, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200"
                  >
                    <div>
                      <h4 className="font-medium text-gray-900">{doc.title}</h4>
                      <p className="text-sm text-gray-500">
                        {doc.pages} • {doc.type}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-300 hover:border-gray-400 rounded-lg bg-transparent"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-semibold mb-6">Ready to discuss your chemical requirements?</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto leading-relaxed text-gray-300">
            Our chemical specialists are ready to help you find the perfect solution for your industrial, research, or
            pharmaceutical application needs.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
            <div className="flex items-center text-gray-300">
              <Mail className="w-5 h-5 mr-3 text-gray-400" />
              <span>chemicals@hamadco.com</span>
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
            className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 text-base font-medium rounded-xl"
          >
            Contact Chemical Specialists
          </Button>
        </div>
      </section>
    </div>
  )
}
