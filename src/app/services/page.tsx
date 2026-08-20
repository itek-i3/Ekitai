import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Container from "@/components/Container";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services | Ekitai Consulting Ltd.",
  description:
    "Explore Ekitai Consulting Ltd.'s eleven core service pillars: strategy and governance, procurement, HR, capacity building, engineering, project management, sustainability, research and M&E, ICT, facility management, and training.",
};

export default function ServicesPage() {
  return (
    <div>
      <section className="bg-navy-950 py-20">
        <Container>
          <span className="inline-block rounded-full border border-gold-400/40 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold-400">
            What We Do
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold text-white sm:text-5xl">
            Core Service Areas
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Ekitai Consulting Ltd. specializes in eleven primary service pillars, providing
            integrated and evidence-based solutions to government institutions, state
            corporations, development partners, NGOs, and private sector organizations.
          </p>
        </Container>
      </section>

      {/* Quick nav */}
      <section className="border-b border-slate-200 bg-white py-6">
        <Container>
          <div className="flex flex-wrap gap-2">
            {services.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-navy-800 hover:border-gold-400 hover:text-gold-600"
              >
                {service.number}. {service.title}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {services.map((service, index) => (
        <section
          key={service.slug}
          id={service.slug}
          className={`scroll-mt-24 py-16 ${index % 2 === 1 ? "bg-slate-50" : "bg-white"}`}
        >
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <span className="text-5xl font-bold text-slate-200">{service.number}</span>
                <div className="mt-2 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-navy-900">
                  <service.icon className="h-7 w-7 text-gold-400" />
                </div>
                <h2 className="mt-4 text-2xl font-bold text-navy-900">{service.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{service.summary}</p>
              </div>
              <div className="lg:col-span-2">
                <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-navy-950">
        <Container className="flex flex-col items-center gap-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Need a customized solution for your organization?
          </h2>
          <p className="max-w-2xl text-lg text-slate-300">
            Talk to our team about how we can tailor our services to your specific needs.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
          >
            Contact Us Today
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </div>
  );
}
