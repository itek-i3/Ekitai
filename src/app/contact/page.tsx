import type { Metadata } from "next";
import Container from "@/components/Container";
import { MapPin, Phone, Mail, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Ekitai Consulting Ltd.",
  description:
    "Get in touch with Ekitai Consulting Ltd. Head office in Amukura, Busia, with branch offices in Nairobi, Mombasa, Kisumu, and Eldoret.",
};

const contactCards = [
  {
    title: "Head Office",
    icon: MapPin,
    lines: ["Amukura, Machakusi-Amukura Road", "Busia, Kenya"],
  },
  {
    title: "Phone",
    icon: Phone,
    lines: ["0722 882048", "+254 722 882048"],
  },
  {
    title: "Email",
    icon: Mail,
    lines: ["ekitaiconsulting@gmail.com"],
  },
  {
    title: "Postal Address",
    icon: Building2,
    lines: ["P.O. Box 2-50408", "Kamuriai, Kenya"],
  },
];

const branchOffices = ["Nairobi", "Mombasa", "Kisumu", "Eldoret"];

export default function ContactPage() {
  return (
    <div>
      <section className="bg-navy-deep py-20">
        <Container>
          <div className="flex items-center gap-3">
            <span className="gold-rule" />
            <span className="text-sm font-semibold uppercase tracking-widest text-gold-400">
              Get In Touch
            </span>
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            We would love to hear about your organization&apos;s needs. Reach out to our head
            office or your nearest branch.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card) => (
              <div key={card.title} className="rounded-xl border border-gold-500/15 bg-white p-6 shadow-sm">
                <div className="icon-tile inline-flex h-12 w-12 items-center justify-center rounded-lg">
                  <card.icon className="h-6 w-6 text-gold-400" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy-900">{card.title}</h3>
                <div className="mt-2 space-y-0.5">
                  {card.lines.map((line) => (
                    <p key={line} className="text-sm leading-relaxed text-slate-600">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream-50 py-20">
        <Container>
          <h2 className="text-center text-2xl font-bold text-navy-900">Branch Offices</h2>
          <p className="mt-2 text-center text-slate-600">
            In addition to our head office, we have a presence in the following locations.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {branchOffices.map((branch) => (
              <div
                key={branch}
                className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-800"
              >
                <MapPin className="h-4 w-4 text-gold-500" />
                {branch}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="text-center">
          <p className="text-lg text-slate-600">
            Prefer to speak directly? Call us at{" "}
            <a href="tel:+254722882048" className="font-semibold text-navy-900 hover:text-gold-600">
              0722 882048
            </a>{" "}
            or email{" "}
            <a
              href="mailto:ekitaiconsulting@gmail.com"
              className="font-semibold text-navy-900 hover:text-gold-600"
            >
              ekitaiconsulting@gmail.com
            </a>
          </p>
        </Container>
      </section>
    </div>
  );
}
