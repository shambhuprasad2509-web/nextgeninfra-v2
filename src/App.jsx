import React from "react";
import datacenter from "./assets/datacenter.jpg";
import dell from "./assets/brands/dell.png";
import hp from "./assets/brands/hp.png";
import lenovo from "./assets/brands/lenovo.png";
import cisco from "./assets/brands/cisco.png";
import fortinet from "./assets/brands/fortinet.png";
import mikrotik from "./assets/brands/mikrotik.png";
import ubiquiti from "./assets/brands/ubiquiti.png";
import apc from "./assets/brands/apc.png";
import samsung from "./assets/brands/samsung.png";
import canon from "./assets/brands/canon.png";
import epson from "./assets/brands/epson.png";
import logitech from "./assets/brands/logitech.png";
import dlink from "./assets/brands/dlink.png";
import intel from "./assets/brands/intel.png";
import kingston from "./assets/brands/kingston.png";

const WHATSAPP_NUMBER = "917834899743";
const PHONE_NUMBER = "7834899743";

const services = [
  "Cloud Solutions",
  "AWS EC2 Management",
  "Microsoft 365 Support",
  "Windows Server Administration",
  "Linux Server Administration",
  "Network & Firewall Management",
  "HPE & Dell Server Support",
  "Remote IT Support",
  "Bulk Laptop Supply",
  "Desktop Procurement",
  "Enterprise Server Supply",
  "Networking Equipment Supply",
  "IT Peripheral Distribution",
  "Data Center Hardware",
  "School & College IT Labs",
  "Corporate IT Procurement",
];

const products = [
  {
    title: "5MP IP CCTV Camera",
    subtitle: "Business & Commercial Surveillance",
    features: [
      "5MP high-resolution video",
      "IP network connectivity",
      "Night vision",
      "ONVIF support*",
      "Indoor / outdoor options*",
      "Business & commercial use",
    ],
  },
  {
    title: "5MP PoE CCTV Camera",
    subtitle: "Simplified Network Installation",
    features: [
      "5MP high-resolution video",
      "PoE network connectivity*",
      "Night vision",
      "Single-cable network + power*",
      "Suitable for shops & offices",
      "Compatible NVR options*",
    ],
  },
  {
    title: "5MP CCTV Solution",
    subtitle: "Complete Business Package",
    features: [
      "5MP cameras",
      "NVR",
      "Storage options",
      "PoE switch*",
      "CAT6 networking*",
      "Installation support*",
    ],
  },
];

const faqs = [
  {
    q: "Do you provide bulk CCTV pricing?",
    a: "Yes. We provide special pricing for bulk requirements, dealers, installers and business customers. Contact us with your required quantity for a quotation.",
  },
  {
    q: "What CCTV camera resolutions are available?",
    a: "Our CCTV range can include 2MP, 3MP, 4MP, 5MP and other configurations depending on current availability and customer requirements.",
  },
  {
    q: "Do you supply CCTV cameras to dealers and installers?",
    a: "Yes. We welcome enquiries from CCTV installers, IT companies, electrical contractors, security-system dealers and resellers.",
  },
  {
    q: "Can I order 10, 20, 50 or 100 cameras?",
    a: "Yes. Bulk quantities can be discussed based on product availability, model and required specifications.",
  },
  {
    q: "Do you provide NVR and storage?",
    a: "Yes. We can help configure compatible NVR, storage, PoE and networking components according to the surveillance requirement.",
  },
  {
    q: "Do you provide installation support?",
    a: "Installation support can be discussed depending on the project location and requirement.",
  },
  {
    q: "Can I get a GST invoice?",
    a: "GST invoicing can be provided where applicable. Please share your billing requirements when requesting a quotation.",
  },
  {
    q: "How can I get a bulk quotation?",
    a: "Send us your name, city, required camera quantity and preferred specification through WhatsApp or the enquiry form.",
  },
];

const brands = [
  { logo: dell, name: "Dell" },
  { logo: hp, name: "HP" },
  { logo: lenovo, name: "Lenovo" },
  { logo: cisco, name: "Cisco" },
  { logo: fortinet, name: "Fortinet" },
  { logo: mikrotik, name: "MikroTik" },
  { logo: ubiquiti, name: "Ubiquiti" },
  { logo: apc, name: "APC" },
  { logo: samsung, name: "Samsung" },
  { logo: canon, name: "Canon" },
  { logo: epson, name: "Epson" },
  { logo: logitech, name: "Logitech" },
  { logo: dlink, name: "D-Link" },
  { logo: intel, name: "Intel" },
  { logo: kingston, name: "Kingston" },
];

const cctvMessage = encodeURIComponent(
  "Hello NextGen Infra, I am interested in CCTV camera bulk pricing. Please share product details and quotation."
);

function track(eventName, label) {
  if (window.gtag) {
    window.gtag("event", eventName, {
      event_category: "CCTV",
      event_label: label,
    });
  }
}

function App() {
  const handleCCTVSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const phone = form.get("phone");
    const city = form.get("city");
    const quantity = form.get("quantity");
    const requirement = form.get("requirement");

    const message = encodeURIComponent(
      `Hello NextGen Infra,

I want a CCTV quotation.

Name: ${name}
Mobile: ${phone}
City: ${city}
Required Quantity: ${quantity}
Requirement: ${requirement || "Not specified"}`
    );

    track("generate_lead", "CCTV Quote Form");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between border-b border-slate-800 px-8 py-5">
        <a href="#" className="text-2xl font-bold text-cyan-400">
          NextGen Infra
        </a>

        <div className="hidden space-x-6 md:block">
          <a href="#services" className="hover:text-cyan-400">Services</a>
          <a href="#cctv" className="hover:text-cyan-400">CCTV</a>
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </div>
      </nav>

      {/* MAIN HERO */}
      <section
        className="relative flex min-h-screen items-center justify-center bg-cover bg-center text-center"
        style={{ backgroundImage: `url(${datacenter})` }}
      >
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-5xl px-6">
          <p className="mb-4 font-semibold tracking-widest text-cyan-400">
            GLOBAL IT INFRASTRUCTURE SERVICES
          </p>

          <h1 className="mb-6 text-5xl font-bold md:text-7xl">
            Enterprise IT Infrastructure,
            <br />
            Cloud Services &
            <br />
            Bulk Hardware Procurement
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-xl text-slate-200">
            Serving businesses across India, Asia, USA, UK and Europe with
            enterprise IT infrastructure services, cloud solutions, networking,
            cybersecurity, server management and bulk IT hardware procurement.
          </p>

          <div className="mb-8">
            <p className="text-lg font-semibold text-cyan-400">
              Backed by 20+ Years of Expertise in Cloud, Servers, Networking &
              Enterprise IT Operations
            </p>
            <p className="mt-2 text-slate-300">
              20+ Years IT Infrastructure Experience
            </p>
            <p className="mt-2 text-slate-300">
              CISCO | MICROSOFT | AWS | Microsoft 365 | Windows Server | Linux |
              Network & Firewall Management
            </p>
          </div>

          <div className="flex flex-col justify-center gap-4 md:flex-row">
            <a
              href="#contact"
              className="rounded-lg bg-cyan-500 px-8 py-4 font-semibold hover:bg-cyan-600"
            >
              Book Free Consultation
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${cctvMessage}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("whatsapp_click", "Main Hero")}
              className="rounded-lg bg-green-600 px-8 py-4 font-semibold hover:bg-green-700"
            >
              💬 Chat With Us
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-8 py-16">
        <h2 className="mb-12 text-center text-4xl font-bold">Our Services</h2>

        <div className="grid gap-6 md:grid-cols-4">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-500"
            >
              <h3 className="font-semibold">{service}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* EXISTING HARDWARE */}
      <section className="bg-slate-900 px-8 py-16">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Enterprise IT Hardware Supply
        </h2>

        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-8 text-lg text-slate-300">
            We supply genuine IT hardware and peripherals in bulk quantities
            for Corporates, Educational Institutions, Government Organizations,
            Hospitals, Manufacturing Units and System Integrators.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              "Bulk IT Procurement",
              "Enterprise Hardware Supply",
              "PAN India Delivery",
              "Competitive Pricing",
            ].map((item) => (
              <div key={item} className="rounded-lg bg-slate-800 p-5">
                ✔ {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="px-8 py-16">
        <h2 className="mb-10 text-center text-4xl font-bold">
          IT Products We Supply
        </h2>

        <div className="grid gap-6 md:grid-cols-4">
          {[
            "Laptops & Desktops",
            "Servers & Storage",
            "Routers & Switches",
            "Firewalls",
            "CCTV & Security",
            "Printers",
            "UPS Systems",
            "Monitors & Accessories",
          ].map((item) => (
            <div key={item} className="rounded-lg bg-slate-900 p-5">
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* BRANDS */}
      <section className="bg-slate-900 px-8 py-16">
        <h2 className="mb-4 text-center text-4xl font-bold">
          Brands We Supply
        </h2>

        <p className="mb-10 text-center text-slate-300">
          Trusted Global Technology Partners
        </p>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-5">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex items-center justify-center rounded-xl bg-white p-5 shadow-lg transition duration-300 hover:scale-105"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-12 object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CCTV LANDING PAGE */}
      <section id="cctv" className="bg-white text-slate-900">
        {/* CCTV HERO */}
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-slate-950 to-slate-950 py-20 text-white lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-4xl">
              <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-orange-400">
                NextGen Infra | CCTV Solutions
              </p>

              <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                5MP CCTV Cameras
                <span className="block text-blue-400">
                  Bulk & Dealer Pricing
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Reliable CCTV solutions for shops, offices, warehouses,
                factories, schools and commercial properties. Ask us for
                competitive bulk pricing and a customised surveillance
                solution.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${cctvMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track("whatsapp_click", "CCTV Hero")}
                  className="rounded-xl bg-green-500 px-7 py-4 text-center font-bold hover:bg-green-600"
                >
                  WhatsApp for Bulk Price
                </a>

                <a
                  href="#cctv-quote"
                  className="rounded-xl border border-blue-400 px-7 py-4 text-center font-bold text-blue-300 hover:bg-blue-500/10"
                >
                  Request a Quotation
                </a>
              </div>

              <div className="mt-8 grid max-w-3xl grid-cols-2 gap-4 text-sm text-slate-300 sm:grid-cols-4">
                <div>✓ Bulk Orders</div>
                <div>✓ Dealer Pricing</div>
                <div>✓ GST Billing*</div>
                <div>✓ Business Support</div>
              </div>

              <p className="mt-5 text-xs text-slate-500">
                *Subject to selected model, availability and applicable terms.
              </p>
            </div>
          </div>
        </div>

        {/* CCTV PRODUCTS */}
        <div className="py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-semibold uppercase tracking-widest text-blue-600">
                CCTV Product Range
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                5MP CCTV Solutions for Business
              </h2>

              <p className="mt-5 text-lg text-slate-600">
                Choose the camera and surveillance configuration according to
                your property, coverage and networking requirements.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {products.map((product) => (
                <div
                  key={product.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                    📷
                  </div>

                  <h3 className="text-xl font-bold">{product.title}</h3>

                  <p className="mt-2 text-sm font-medium text-blue-600">
                    {product.subtitle}
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-slate-600">
                    {product.features.map((feature) => (
                      <li key={feature}>✓ {feature}</li>
                    ))}
                  </ul>

                  <a
                    href="#cctv-quote"
                    className="mt-7 block rounded-xl bg-slate-900 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700"
                  >
                    Ask for Price
                  </a>
                </div>
              ))}
            </div>

            <p className="mt-8 text-center text-xs text-slate-500">
              *Specifications depend on the selected model. Confirm final
              specifications before purchase.
            </p>
          </div>
        </div>

        {/* BULK PRICING */}
        <div className="bg-slate-100 py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="font-semibold uppercase tracking-widest text-orange-600">
                  Bulk Pricing
                </p>

                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                  Need 10, 20, 50 or 100+ Cameras?
                </h2>

                <p className="mt-5 text-lg leading-8 text-slate-600">
                  Tell us your quantity, location and required specifications.
                  We can prepare a quotation based on your project requirement.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    ["10+ Cameras", "Small business and shop requirements"],
                    ["20–50 Cameras", "Office, school, warehouse and commercial projects"],
                    ["100+ Cameras", "Dealer, installer and large project requirements"],
                  ].map(([title, text]) => (
                    <div key={title} className="rounded-xl bg-white p-5 shadow-sm">
                      <strong>{title}</strong>
                      <p className="mt-1 text-sm text-slate-600">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-slate-950 p-8 text-white shadow-2xl">
                <h3 className="text-2xl font-bold">Get Your Bulk CCTV Quote</h3>

                <p className="mt-3 text-slate-400">
                  Send us your requirement and our team will contact you.
                </p>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${cctvMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track("whatsapp_click", "Bulk Pricing")}
                  className="mt-8 block rounded-xl bg-green-500 px-6 py-4 text-center font-bold hover:bg-green-600"
                >
                  WhatsApp for Bulk Pricing
                </a>

                <a
                  href={`tel:${PHONE_NUMBER}`}
                  onClick={() => track("phone_call", "Bulk Pricing")}
                  className="mt-4 block rounded-xl border border-slate-700 px-6 py-4 text-center font-bold hover:bg-slate-900"
                >
                  Call {PHONE_NUMBER}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* DEALER */}
        <div className="bg-blue-700 py-20 text-white">
          <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
            <p className="font-semibold uppercase tracking-widest text-blue-200">
              Dealer & Installer Program
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Are You a CCTV Dealer or Installer?
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-100">
              Partner with NextGen Infra for CCTV, networking and surveillance
              requirements. We welcome enquiries from installers, IT companies,
              electrical contractors, computer dealers and security-system
              resellers.
            </p>

            <div className="mt-10 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Bulk pricing",
                "Multiple camera options",
                "NVR & networking solutions",
                "Business support",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-white/10 p-5 text-center font-semibold backdrop-blur"
                >
                  ✓ {item}
                </div>
              ))}
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hello NextGen Infra, I am a CCTV dealer/installer and would like to discuss your dealer/bulk pricing."
              )}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("whatsapp_click", "Dealer Program")}
              className="mt-10 inline-block rounded-xl bg-white px-8 py-4 font-bold text-blue-700 hover:bg-slate-100"
            >
              Become a Dealer / Partner
            </a>
          </div>
        </div>

        {/* WHY NEXTGEN */}
        <div className="py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-semibold uppercase tracking-widest text-blue-600">
                Why NextGen Infra
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                More Than Just CCTV Cameras
              </h2>

              <p className="mt-5 text-lg text-slate-600">
                We can help connect your CCTV requirement with networking,
                servers, storage and IT infrastructure.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["IT Infrastructure", "CCTV can be integrated with your wider networking and IT environment."],
                ["Networking", "PoE, switches, CAT6 and network configuration can be included where required."],
                ["Business Solutions", "Solutions for shops, offices, warehouses, schools and commercial environments."],
                ["Technical Support", "Get technical guidance for selecting and deploying your surveillance solution."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-slate-200 p-7">
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CCTV QUOTE FORM */}
        <div id="cctv-quote" className="bg-slate-950 py-20 text-white">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <p className="font-semibold uppercase tracking-widest text-orange-400">
                  Request a Quote
                </p>

                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                  Tell Us Your CCTV Requirement
                </h2>

                <p className="mt-5 text-lg leading-8 text-slate-400">
                  Whether you need 4 cameras for a shop or 100+ cameras for a
                  commercial project, send us your requirement.
                </p>

                <div className="mt-8 space-y-4 text-slate-300">
                  <p>✓ Bulk & dealer enquiries</p>
                  <p>✓ 5MP IP / PoE options</p>
                  <p>✓ NVR & storage solutions</p>
                  <p>✓ Networking support</p>
                  <p>✓ Installation support*</p>
                </div>
              </div>

              <form
                onSubmit={handleCCTVSubmit}
                className="rounded-3xl bg-white p-7 text-slate-900 shadow-2xl sm:p-9"
              >
                <div className="space-y-5">
                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  />

                  <input
                    required
                    name="phone"
                    type="tel"
                    placeholder="Mobile / WhatsApp Number"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  />

                  <input
                    required
                    name="city"
                    type="text"
                    placeholder="City"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  />

                  <select
                    required
                    name="quantity"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  >
                    <option value="">Select Required Quantity</option>
                    <option>1–4 cameras</option>
                    <option>5–9 cameras</option>
                    <option>10–19 cameras</option>
                    <option>20–49 cameras</option>
                    <option>50–99 cameras</option>
                    <option>100+ cameras</option>
                  </select>

                  <textarea
                    name="requirement"
                    rows="4"
                    placeholder="Tell us about your CCTV requirement..."
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  />

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-700 px-6 py-4 font-bold text-white hover:bg-blue-800"
                  >
                    Get CCTV Quotation
                  </button>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${cctvMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => track("whatsapp_click", "CCTV Quote Form")}
                    className="block w-full rounded-xl bg-green-500 px-6 py-4 text-center font-bold text-white hover:bg-green-600"
                  >
                    WhatsApp Instead
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="text-center">
              <p className="font-semibold uppercase tracking-widest text-blue-600">
                FAQ
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  <summary className="cursor-pointer list-none font-semibold">
                    {faq.q}
                  </summary>
                  <p className="mt-3 leading-7 text-slate-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* CCTV FINAL CTA */}
        <div className="bg-gradient-to-r from-blue-800 to-slate-950 py-16 text-white">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to Secure Your Business?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-blue-100">
              Get competitive CCTV pricing for your shop, office, warehouse,
              project or dealership requirement.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${cctvMessage}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => track("whatsapp_click", "CCTV Final CTA")}
                className="rounded-xl bg-green-500 px-8 py-4 font-bold hover:bg-green-600"
              >
                WhatsApp Now
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                onClick={() => track("phone_call", "CCTV Final CTA")}
                className="rounded-xl bg-white px-8 py-4 font-bold text-slate-900 hover:bg-slate-100"
              >
                Call {PHONE_NUMBER}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-slate-900 px-8 py-16">
        <h2 className="mb-6 text-4xl font-bold">About NextGen Infra</h2>

        <p className="mb-6 max-w-4xl text-slate-300">
          NextGen Infra is led by an experienced IT professional with over 20
          years of hands-on expertise in IT infrastructure, cloud services,
          networking, server administration and enterprise technology support.
        </p>

        <p className="mb-6 max-w-4xl text-slate-300">
          We specialize in Microsoft 365, Google Workspace, Windows Server,
          Linux Server Administration, AWS EC2, Network & Firewall Management,
          HPE and Dell Server Support, IT Asset Management, Remote IT
          Operations and CCTV/networking solutions.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-4">
          <div className="rounded-lg bg-slate-800 p-5">
            <h3 className="text-3xl font-bold text-cyan-400">20+</h3>
            <p>Years Experience</p>
          </div>
          <div className="rounded-lg bg-slate-800 p-5">
            <h3 className="text-3xl font-bold text-cyan-400">AWS</h3>
            <p>Cloud Management</p>
          </div>
          <div className="rounded-lg bg-slate-800 p-5">
            <h3 className="text-3xl font-bold text-cyan-400">365</h3>
            <p>Microsoft 365 Support</p>
          </div>
          <div className="rounded-lg bg-slate-800 p-5">
            <h3 className="text-3xl font-bold text-cyan-400">IT</h3>
            <p>Infrastructure Support</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-8 py-16">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Contact NextGen Infra
        </h2>

        <div className="mx-auto max-w-4xl rounded-xl bg-slate-900 p-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-2xl font-semibold">Get in Touch</h3>
              <p className="mb-3">📧 support@nextgeninfra.com</p>
              <p className="mb-3">📍 Noida, Uttar Pradesh, India</p>
              <p className="mb-6">🌎 Serving USA, UK, Canada & Italy</p>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${cctvMessage}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => track("whatsapp_click", "Main Contact")}
                className="inline-block rounded-xl bg-green-600 px-6 py-3 font-semibold hover:bg-green-700"
              >
                💬 Chat on WhatsApp
              </a>
            </div>

            <div className="space-y-4">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="block rounded-xl border border-slate-700 px-5 py-4 hover:border-cyan-400"
              >
                📞 Call: {PHONE_NUMBER}
              </a>

              <a
                href="mailto:support@nextgeninfra.com"
                className="block rounded-xl border border-slate-700 px-5 py-4 hover:border-cyan-400"
              >
                📧 Email: support@nextgeninfra.com
              </a>

              <a
                href="#cctv-quote"
                className="block rounded-xl bg-cyan-500 px-5 py-4 text-center font-bold text-slate-950 hover:bg-cyan-400"
              >
                🚀 Request CCTV Bulk Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING WHATSAPP */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${cctvMessage}`}
        target="_blank"
        rel="noreferrer"
        onClick={() => track("whatsapp_click", "Floating Button")}
        className="fixed bottom-6 right-6 z-50 rounded-full bg-green-600 px-5 py-3 font-semibold text-white shadow-lg hover:bg-green-700"
        aria-label="Chat with NextGen Infra on WhatsApp"
      >
        💬 WhatsApp
      </a>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} NextGen Infra. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
