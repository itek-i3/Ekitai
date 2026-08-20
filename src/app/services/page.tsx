import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      <section className="bg-navy-deep py-20">
        <Container>
          <div className="flex items-center gap-3">
            <span className="gold-rule" />
            <span className="text-sm font-semibold uppercase tracking-widest text-gold-400">
              What We Do
            </span>
          </div>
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

      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col rounded-xl border border-gold-500/15 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="icon-tile inline-flex h-12 w-12 items-center justify-center rounded-lg">
                    <service.icon className="h-6 w-6 text-gold-400" />
                  </div>
                  <span className="text-3xl font-bold text-slate-200">{service.number}</span>
                </div>
                <h2 className="mt-4 text-lg font-semibold text-navy-900 group-hover:text-gold-600">
                  {service.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-800 group-hover:text-gold-600">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy-deep">
        <Container className="flex flex-col items-center gap-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Need a customized solution for your organization?
          </h2>
          <p className="max-w-2xl text-lg text-slate-300">
            Talk to our team about how we can tailor our services to your specific needs.
          </p>
          <Link
            href="/contact"
            className="btn-gold inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-navy-950"
          >
            Contact Us Today
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </div>
  );
}
