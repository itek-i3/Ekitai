import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/services";
import { coreValues } from "@/data/coreValues";
import { stats, partners } from "@/data/stats";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, var(--color-gold-500) 0, transparent 35%), radial-gradient(circle at 80% 0%, var(--color-green-500) 0, transparent 40%)",
          }}
        />
        <Container className="relative py-24 sm:py-32">
          <span className="inline-block rounded-full border border-gold-400/40 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold-400">
            Multidisciplinary Consulting Firm
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Professional Expertise.
            <br />
            <span className="text-gold-400">Innovative Solutions.</span>
            <br />
            Sustainable Impact.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Ekitai Consulting Ltd. delivers integrated strategy, human resource, procurement,
            engineering, project management, research and capacity-building services to
            government institutions, state corporations, development partners, NGOs, and
            private sector organizations.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Get in Touch
            </Link>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="bg-navy-900">
        <Container className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <div className="text-3xl font-bold text-gold-400 sm:text-4xl">{stat.value}</div>
              <div className="mt-1 text-sm text-slate-300">{stat.label}</div>
            </div>
          ))}
        </Container>
      </section>

      {/* About teaser */}
      <section className="py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="A trusted partner in consulting, procurement and business solutions"
              description="We bring together a highly skilled team of experts in strategy and governance, human resource management, project and programme management, engineering, procurement and supply chain management, research and analytics, ICT, environmental and social safeguards, institutional capacity building, and facility management."
            />
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-gold-600"
            >
              Learn more about us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["People Centred", "Results Driven", "Trusted Partnerships", "Innovation in Action"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-green-600" />
                  <span className="text-sm font-semibold text-navy-900">{item}</span>
                </div>
              )
            )}
          </div>
        </Container>
      </section>

      {/* Core values */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What Drives Us"
            title="Our Core Values"
            description="Ekitai Consulting Ltd. upholds the following core values that guide our work, shape our culture and define our commitment to clients and communities."
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-navy-900">
                  <value.icon className="h-6 w-6 text-gold-400" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy-900">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Services teaser */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What We Do"
            title="Core Service Areas"
            description="Ekitai Consulting Ltd. specializes in integrated, evidence-based solutions across eleven service pillars."
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-navy-900">
                  <service.icon className="h-6 w-6 text-gold-400" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy-900 group-hover:text-gold-600">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.summary}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              View All 11 Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Partners */}
      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <Container>
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-slate-500">
            Collaborating for Impact &mdash; Trusted by Leading Institutions
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {partners.map((partner) => (
              <span
                key={partner}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-navy-800"
              >
                {partner}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-navy-950">
        <Container className="flex flex-col items-center gap-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to work with a trusted consulting partner?
          </h2>
          <p className="max-w-2xl text-lg text-slate-300">
            Let&apos;s discuss how Ekitai Consulting Ltd. can support your organization&apos;s
            strategy, operations and development goals.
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
