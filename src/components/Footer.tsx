import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { services } from "@/data/services";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/team", label: "Our Team" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep border-t border-gold-500/15 text-slate-300">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Image
            src="/images/logo.png"
            alt="Ekitai Consulting Ltd."
            width={160}
            height={86}
            className="h-16 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Professional Expertise. Innovative Solutions. Sustainable Impact.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-gold-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
            Our Services
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="hover:text-gold-400">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <span>
                Head Office: Amukura, Machakusi-Amukura Road, Busia
                <br />
                Branches: Nairobi, Mombasa, Kisumu, Eldoret
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-gold-400" />
              <a href="tel:+254722882048" className="hover:text-gold-400">
                0722 882048
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-gold-400" />
              <a href="mailto:ekitaiconsulting@gmail.com" className="hover:text-gold-400">
                ekitaiconsulting@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold-500/10 py-6">
        <p className="text-center text-xs text-slate-500">
          &copy; {year} Ekitai Consulting Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
