import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  BookOpen,
  Check,
  FileText,
  Globe2,
  MapPin,
  Mail,
  Phone,
  Package2,
  ShieldCheck,
  Ship,
  Thermometer,
} from "lucide-react"

export default function MedicalExportsPage() {
  const productCategories = [
    {
      title: "Antibiotics",
      examples: ["Amoxicillin", "Ciprofloxacin", "Azithromycin"],
    },
    {
      title: "Vitamins & Nutraceuticals",
      examples: ["Multivitamins", "Vitamin C", "Iron & Folic Acid"],
    },
    {
      title: "Generic Medicines",
      examples: ["Paracetamol", "Metformin", "Losartan"],
    },
    {
      title: "Medical Devices & Consumables",
      examples: ["Surgical gloves", "Syringes", "BP monitors"],
    },
    {
      title: "Specialty Pharmaceuticals",
      examples: ["ARVs", "Antimalarials", "Oncology drugs"],
    },
  ]

  const listingIncludes = [
    { label: "Description & Composition", icon: BookOpen },
    { label: "Strength & Dosage Form", icon: Package2 },
    { label: "Shelf Life & Packaging Options", icon: Ship },
    { label: "Export Certifications (COPP, CoA, MSDS, etc.)", icon: FileText },
  ]

  const services = [
    {
      title: "Product Sourcing",
      desc: "From WHO‑GMP & CDSCO‑certified Indian manufacturers",
      icon: ShieldCheck,
    },
    {
      title: "Export Documentation",
      desc: "Invoice, Packing List, Certificate of Origin, COPP",
      icon: FileText,
    },
    {
      title: "Regulatory Compliance",
      desc: "CDSCO, DGFT and country‑specific registration guidance",
      icon: ShieldCheck,
    },
    {
      title: "Shipping & Logistics",
      desc: "End‑to‑end support for air and sea freight",
      icon: Ship,
    },
    {
      title: "Cold Chain Logistics",
      desc: "Temperature‑controlled handling for sensitive products",
      icon: Thermometer,
    },
    {
      title: "Labeling & Packaging",
      desc: "Country‑specific labeling and packaging support",
      icon: Package2,
    },
  ]

  const markets = [
    "Nigeria",
    "Ghana",
    "Kenya",
    "Ethiopia",
    "Uganda",
    "Rwanda",
    "South Africa",
    "Tanzania",
    "Other African nations",
  ]

  const articles = [
    "How to Import Medicines from India to Africa",
    "What is a Certificate of Pharmaceutical Product (COPP)?",
    "Understanding Regulatory Requirements in Kenya and Nigeria",
    "How to Ensure Cold Chain Compliance in African Markets",
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-[80vh] min-h-[560px] w-full overflow-hidden">
        <Image
          src={"/modern-medical-facility-with-clean-equipment.png"}
          alt="Modern medical facility"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 h-full w-full">
          <div className="mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center">
            <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to categories
            </Link>
            <Badge className="mb-4 border-0 bg-white/15 text-white">HAMAD CO</Badge>
            <h1 className="text-balance text-4xl md:text-5xl lg:text-6xl font-light tracking-wide text-white">
              Trusted Pharmaceutical Exporters from India to Africa
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/90">Delivering Health. Ensuring Compliance.</p>
            <p className="mt-8 max-w-3xl text-pretty text-white/85 leading-relaxed">
              We are a merchant export company based in India, specializing in sourcing and exporting high‑quality
              pharmaceutical products to markets across Africa. From compliance to logistics, HAMAD CO handles it all—so
              you can focus on what matters most: delivering better health outcomes.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button className="rounded-full bg-blue-600 hover:bg-blue-700 px-6">Request catalog</Button>
              <Button
                variant="outline"
                className="rounded-full border-white/40 text-white hover:bg-white/15 px-6 bg-transparent"
              >
                Talk to expert
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & About */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
                <CardDescription>
                  To be a trusted bridge between India’s leading pharmaceutical producers and the growing healthcare
                  needs of African countries—delivering quality medicines with integrity and efficiency.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">About Us</CardTitle>
                <CardDescription>
                  HAMAD CO is a merchant export company focused on delivering Indian pharmaceutical products to clients
                  across Africa. Our business is built on reliability, compliance, and strong partnerships with
                  certified Indian manufacturers.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-4">
        <div className="mx-auto max-w-6xl px-6">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-2xl">Why Choose HAMAD CO?</CardTitle>
              <CardDescription>Built on compliance, reliability, and market expertise.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              {[
                "Products sourced from WHO‑GMP & CDSCO‑certified facilities",
                "End‑to‑end export support, including documentation and logistics",
                "Deep understanding of African pharma markets",
                "Transparent business practices and competitive pricing",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 text-blue-600" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900">Products</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              All products meet international standards and are sourced from licensed Indian manufacturers with required
              certifications.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((cat) => (
              <Card key={cat.title} className="rounded-2xl hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{cat.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-gray-600">
                  <span className="block mb-2 font-medium text-gray-900">E.g.,</span>
                  <ul className="list-disc pl-5 space-y-1">
                    {cat.examples.map((ex) => (
                      <li key={ex}>{ex}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Each Listing Includes */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {listingIncludes.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="rounded-xl border bg-white px-4 py-5 flex items-center gap-3 text-sm">
                  <Icon className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-800">{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Export Services */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900">Export Services</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              We handle the entire export workflow—from sourcing to delivery—while maintaining full compliance with both
              Indian and African regulatory requirements.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon
              return (
                <Card key={s.title} className="rounded-2xl">
                  <CardHeader className="flex-row items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-50 grid place-items-center">
                      <Icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="p-0">
                      <CardTitle className="text-lg">{s.title}</CardTitle>
                      <CardDescription>{s.desc}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Markets We Serve */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl md:text-3xl font-light text-gray-900">Markets We Serve</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {markets.map((m) => (
              <Badge key={m} variant="outline" className="rounded-full border-gray-300 text-gray-800">
                <Globe2 className="mr-2 h-3.5 w-3.5" />
                {m}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl md:text-3xl font-light text-gray-900">Blog / Resources</h2>
            <Link href="#" className="text-blue-700 hover:underline text-sm">
              View all
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {articles.map((a) => (
              <Card key={a} className="rounded-xl hover:shadow-md transition-shadow">
                <CardContent className="p-5 flex items-start gap-3">
                  <BookOpen className="h-5 w-5 text-blue-600 mt-0.5" />
                  <p className="text-gray-800">{a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-light">Contact Us</h2>
          <p className="mt-3 text-white/80">Ready to place an order or need more information? We’re here to help.</p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-white/10">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <p className="text-sm text-white/70">Phone</p>
              <p className="mt-1 font-medium tracking-wide">+966599274750</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-white/10">
                <Mail className="h-5 w-5 text-white" />
              </div>
              <p className="text-sm text-white/70">Email</p>
              <p className="mt-1 font-medium tracking-wide">Hamad@Hamadco.in</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-white/10">
                <Globe2 className="h-5 w-5 text-white" />
              </div>
              <p className="text-sm text-white/70">Website</p>
              <p className="mt-1 font-medium tracking-wide">www.hamadco.in</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-white/10">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <p className="text-sm text-white/70">Location</p>
              <p className="mt-1 font-medium tracking-wide">Kerala, India</p>
            </div>
          </div>

          <div className="mt-10">
            <Button className="rounded-full bg-blue-600 hover:bg-blue-700 px-7">Request Medical Catalog</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
