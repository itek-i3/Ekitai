import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowLeft, Check, ChevronRight } from "lucide-react";
import Container from "@/components/Container";
import { services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: `${service.title} | Ekitai Consulting Ltd.`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = services.findIndex((s) => s.slug === slug);
  const service = services[index];

  if (!service) {
    notFound();
  }

  const previous = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];

  return (
    <div>
      <section className="bg-navy-950 py-20">
        <Container>
          <nav className="flex items-center gap-1.5 text-xs text-slate-400">
            <Link href="/" className="hover:text-gold-400">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-gold-400">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-slate-300">{service.title}</span>
          </nav>

          <div className="mt-6 flex items-center gap-4">
            <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold-500">
              <service.icon className="h-7 w-7 text-navy-950" />
            </div>
            <span className="text-5xl font-bold text-white/10">{service.number}</span>
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold text-white sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            {service.summary}
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-xl font-semibold text-navy-900">What This Service Covers</h2>
          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {service.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-base text-slate-700">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-slate-50 py-10">
        <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={`/services/${previous.slug}`}
            className="group flex items-center gap-3 text-left"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-gold-600" />
            <div>
              <div className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Previous
              </div>
              <div className="text-sm font-semibold text-navy-900 group-hover:text-gold-600">
                {previous.title}
              </div>
            </div>
          </Link>
          <Link
            href={`/services/${next.slug}`}
            className="group flex items-center gap-3 text-right sm:flex-row-reverse"
          >
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-gold-600" />
            <div>
              <div className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Next
              </div>
              <div className="text-sm font-semibold text-navy-900 group-hover:text-gold-600">
                {next.title}
              </div>
            </div>
          </Link>
        </Container>
      </section>

      <section className="bg-navy-950">
        <Container className="flex flex-col items-center gap-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Interested in this service?
          </h2>
          <p className="max-w-2xl text-lg text-slate-300">
            Talk to our team about how we can tailor {service.title.toLowerCase()} to your
            organization&apos;s needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
            >
              Contact Us Today
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              View All Services
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
