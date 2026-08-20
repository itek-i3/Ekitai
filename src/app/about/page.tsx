import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { coreValues } from "@/data/coreValues";
import { Crosshair, Clock, Lightbulb, Users, Puzzle, Gauge, Target, Lock, Scale, FileCheck, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Ekitai Consulting Ltd.",
  description:
    "Learn about Ekitai Consulting Ltd.'s mission, quality standards, core values, commitment to clients, and professional ethics.",
};

const qualityPillars = [
  {
    title: "Precision",
    description: "Ensuring all outputs are evidence-based and thoroughly validated.",
    icon: Crosshair,
  },
  {
    title: "Timeliness",
    description: "Delivering services and reports within agreed timelines.",
    icon: Clock,
  },
  {
    title: "Innovation",
    description: "Continuously applying creative solutions to meet evolving client needs.",
    icon: Lightbulb,
  },
  {
    title: "Stakeholder Satisfaction",
    description: "Prioritizing client engagement, feedback, and participatory approaches in every assignment.",
    icon: Users,
  },
];

const commitmentPillars = [
  {
    title: "Customizing Solutions",
    description: "We tailor interventions to the specific needs and context of each client.",
    icon: Puzzle,
  },
  {
    title: "Resource Optimization",
    description: "We ensure efficient use of resources while maintaining high-quality outputs.",
    icon: Gauge,
  },
  {
    title: "Impact-Focused Delivery",
    description: "We measure outcomes and provide actionable recommendations for continued improvement.",
    icon: Target,
  },
  {
    title: "Client-Centric Approach",
    description: "We engage clients at every stage of service delivery to ensure alignment with their goals.",
    icon: Users,
  },
];

const ethicsPillars = [
  {
    title: "Confidentiality and Privacy",
    description: "Maintaining confidentiality and respecting sensitive client information.",
    icon: Lock,
  },
  {
    title: "Integrity and Impartiality",
    description: "Delivering services with honesty, fairness, and impartiality.",
    icon: Scale,
  },
  {
    title: "Ethical Standards and Compliance",
    description: "Ensuring all staff adhere to ethical standards in research, reporting, and consultancy practices.",
    icon: FileCheck,
  },
  {
    title: "Respect, Responsibility & Continuous Learning",
    description: "Fostering a culture of respect, responsibility, and continuous learning within our team and with clients.",
    icon: HeartHandshake,
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-navy-deep py-20">
        <Container>
          <div className="flex items-center gap-3">
            <span className="gold-rule" />
            <span className="text-sm font-semibold uppercase tracking-widest text-gold-400">
              About Ekitai Consulting Ltd.
            </span>
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold text-white sm:text-5xl">
            Excellence, Integrity, Innovation.
          </h1>
        </Container>
      </section>

      {/* Executive Summary */}
      <section className="py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-3">
            <SectionHeading eyebrow="Executive Summary" title="Who We Are" />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
              <p>
                Ekitai Consulting Ltd. is a goal-oriented and results-driven multidisciplinary
                consulting firm providing integrated professional services to government
                institutions, state corporations, development partners, NGOs, and private sector
                organizations. We bring together a highly skilled team of experts in strategy and
                governance, human resource management, project and programme management,
                engineering, procurement and supply chain management, research and analytics, ICT
                and digital transformation, environmental and social safeguards, institutional
                capacity building, and facility management to deliver practical, innovative, and
                sustainable solutions that address complex organizational and development
                challenges.
              </p>
              <p>
                We are committed to enhancing organizational performance, strengthening
                institutions, and delivering measurable impact through excellence, integrity,
                innovation, and client-focused service. By combining technical expertise with
                international best practices, we support our clients from strategy and planning
                through implementation, capacity development, procurement, and operational
                support.
              </p>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="photo-frame relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/photo-team-laptop.jpg"
                alt="Ekitai Consulting Ltd. consultants at work"
                fill
                sizes="(min-width: 1024px) 400px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Quality Statement */}
      <section className="bg-cream-50 py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Promise"
            title="Quality Statement"
            description="Ekitai Consulting Ltd. is committed to delivering high-quality, reliable, and innovative consulting solutions that exceed client expectations. We implement best-practice methodologies, adhere to international standards, and employ robust monitoring and evaluation systems to ensure that all services are accurate, timely, and impactful."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {qualityPillars.map((pillar) => (
              <div key={pillar.title} className="rounded-xl border border-gold-500/15 bg-white p-6 shadow-sm">
                <div className="icon-tile inline-flex h-12 w-12 items-center justify-center rounded-lg">
                  <pillar.icon className="h-6 w-6 text-gold-400" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy-900">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="What Drives Us" title="Our Core Values" align="center" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <div key={value.title} className="rounded-xl border border-gold-500/15 bg-white p-6 shadow-sm">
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

      {/* Commitment to Clients */}
      <section className="bg-navy-900 py-20">
        <Container>
          <SectionHeading
            eyebrow="Delivering Value"
            title="Our Commitment to Clients"
            description="Ekitai Consulting Ltd. is dedicated to delivering value for money and ensuring maximum return on client investment."
            light
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {commitmentPillars.map((pillar) => (
              <div key={pillar.title} className="rounded-xl border border-white/10 bg-white/5 p-6">
                <div className="icon-tile-gold inline-flex h-12 w-12 items-center justify-center rounded-lg">
                  <pillar.icon className="h-6 w-6 text-navy-950" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Professionalism and Ethics */}
      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="How We Work"
            title="Professionalism and Ethics"
            description="Professionalism and ethics are at the heart of Ekitai Consulting Ltd.'s operations. These principles guide how we work, the decisions we make, and the value we deliver to our clients and communities."
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ethicsPillars.map((pillar) => (
              <div key={pillar.title} className="rounded-xl border border-gold-500/15 bg-white p-6 shadow-sm">
                <div className="icon-tile inline-flex h-12 w-12 items-center justify-center rounded-lg">
                  <pillar.icon className="h-6 w-6 text-gold-400" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy-900">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-lg font-semibold text-navy-900">
            Ethical Practice. Professional Excellence. Lasting Impact.
          </p>
        </Container>
      </section>
    </div>
  );
}
