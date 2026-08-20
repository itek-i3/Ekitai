import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { team } from "@/data/team";
import { Smartphone, ShieldCheck, Users2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Team | Ekitai Consulting Ltd.",
  description:
    "Meet the key personnel behind Ekitai Consulting Ltd. — experts in policy, HR, research, finance, environmental safeguards, and engineering.",
};

function getInitials(name: string) {
  const words = name.replace(/&/g, " ").split(" ").filter(Boolean);
  return (words[0]?.[0] ?? "") + (words[1]?.[0] ?? "");
}

const methodology = [
  {
    title: "Digital Data Systems",
    description: "Real-time data capture with ODK, Kobo Collect and SurveyCTO for real-time data accuracy.",
    icon: Smartphone,
    points: ["GPS and time-stamped data for accuracy", "Cloud synchronization for faster reporting and decision-making"],
  },
  {
    title: "Quality Assurance",
    description: "Pilot testing, spot checks, and systematic reporting.",
    icon: ShieldCheck,
    points: ["Pilot testing of tools and instruments", "Field supervision and spot checks", "Data validation and consistency checks"],
  },
  {
    title: "Participatory Approaches",
    description: "Stakeholder mapping, workshops, and consultative engagement.",
    icon: Users2,
    points: ["Inclusive workshops and focus group discussions", "Consultative engagement for ownership and impact"],
  },
];

export default function TeamPage() {
  return (
    <div>
      <section className="bg-navy-deep py-20">
        <Container>
          <div className="flex items-center gap-3">
            <span className="gold-rule" />
            <span className="text-sm font-semibold uppercase tracking-widest text-gold-400">
              Key Personnel
            </span>
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold text-white sm:text-5xl">
            Our Team
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Our team combines deep expertise, practical experience, and a shared commitment to
            delivering high-quality, impactful and sustainable solutions.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-xl border border-gold-500/15 bg-white p-6 text-center shadow-sm"
              >
                <div className="icon-tile mx-auto flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold text-gold-400">
                  {getInitials(member.name)}
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy-900">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-gold-600">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Methodology */}
      <section className="bg-cream-50 py-20">
        <Container>
          <SectionHeading
            eyebrow="How We Deliver"
            title="Methodology and Technology"
            description="We utilize modern, efficient, and participatory methods to deliver credible, actionable and sustainable results."
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {methodology.map((item) => (
              <div key={item.title} className="rounded-xl border border-gold-500/15 bg-white p-6 shadow-sm">
                <div className="icon-tile inline-flex h-12 w-12 items-center justify-center rounded-lg">
                  <item.icon className="h-6 w-6 text-gold-400" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                <ul className="mt-4 space-y-2">
                  {item.points.map((point) => (
                    <li key={point} className="text-sm text-slate-600">
                      &bull; {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
