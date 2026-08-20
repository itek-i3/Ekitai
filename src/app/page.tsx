import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/services";
import { coreValues } from "@/data/coreValues";
import { stats, partners } from "@/data/stats";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-deep">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 10%, var(--color-gold-500) 0, transparent 38%), radial-gradient(circle at 85% -5%, var(--color-gold-300) 0, transparent 30%)",
          }}
        />
        <Container className="relative grid grid-cols-1 items-center gap-12 pt-20 pb-28 sm:pt-28 lg:grid-cols-2 lg:pb-36">
          <div>
            <div className="flex items-center gap-3">
              <span className="gold-rule" />
              <span className="text-sm font-semibold uppercase tracking-widest text-gold-400">
                Multidisciplinary Consulting Firm
              </span>
            </div>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Professional Expertise.
              <br />
              <span className="text-gold-gradient">Innovative Solutions.</span>
              <br />
              Sustainable Impact.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Ekitai Consulting Ltd. delivers integrated strategy, human resource, procurement,
              engineering, project management, research and capacity-building services to
              government institutions, state corporations, development partners, NGOs, and
              private sector organizations.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="btn-gold inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-navy-950"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-gold-400/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 -z-10 rounded-2xl border border-gold-400/20" />
            <div className="photo-frame relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/photo-team-laptop.jpg"
                alt="Ekitai Consulting Ltd. team reviewing client work"
                fill
                sizes="(min-width: 1024px) 480px, 0px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
            </div>
          </div>
        </Container>
      </section>

      {/* Stats — elevated card overlapping the hero */}
      <Container className="relative -mt-16 sm:-mt-20">
        <div className="icon-tile grid grid-cols-2 gap-x-6 gap-y-8 rounded-2xl px-6 py-10 sm:grid-cols-4 sm:px-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-gold-400 sm:text-4xl">{stat.value}</div>
              <div className="mt-1 text-sm text-slate-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>

      {/* About teaser */}
      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <div className="photo-frame relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/images/photo-engineers.jpg"
                alt="Ekitai Consulting Ltd. engineering and infrastructure advisory in the field"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Who We Are"
              title="A trusted partner in consulting, procurement and business solutions"
              description="We bring together a highly skilled team of experts in strategy and governance, human resource management, project and programme management, engineering, procurement and supply chain management, research and analytics, ICT, environmental and social safeguards, institutional capacity building, and facility management."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {["People Centred", "Results Driven", "Trusted Partnerships", "Innovation in Action"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-gold-500/30 bg-cream-50 px-4 py-1.5 text-sm font-medium text-navy-800"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-gold-600"
            >
              Learn more about us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Core values */}
      <section className="bg-cream-50 py-20 sm:py-24">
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
                className="rounded-xl border border-gold-500/15 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="icon-tile inline-flex h-12 w-12 items-center justify-center rounded-lg">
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
                href={`/services/${service.slug}`}
                className="group rounded-xl border border-gold-500/15 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="icon-tile inline-flex h-12 w-12 items-center justify-center rounded-lg">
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
              className="inline-flex items-center gap-2 rounded-md border border-gold-500/25 bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
            >
              View All 11 Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Partners */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0">
          <Image
            src="/images/photo-handshake.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy-950/90" />
        </div>
        <Container className="relative">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-gold-400">
            Collaborating for Impact &mdash; Trusted by Leading Institutions
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {partners.map((partner) => (
              <span
                key={partner}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 backdrop-blur-sm"
              >
                {partner}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-navy-deep">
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
