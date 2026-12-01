
import { Mail, MapPin } from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";

import { Container } from "#/components/common/Container";

const exploreLinks = [
  { label: "Destinations", href: "/destinations" },
  { label: "Tours", href: "/tours" },
  { label: "Hotels & Transport", href: "/hotels" },
  { label: "Local Guides", href: "/guides" },
  { label: "Trip Planner", href: "/plan" },
];

const partnerLinks = [
  { label: "For Travel Agencies", href: "/agency/dashboard" },
  { label: "For Hotels & Rides", href: "/hotels" },
  { label: "For Tour Guides", href: "/guides" },
  { label: "Become a Partner", href: "/register" },
];

const supportLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

// const socialLinks = [
//   {
//     label: "Instagram",
//     href: "#",
//     icon: Instagram,
//   },
//   {
//     label: "LinkedIn",
//     href: "#",
//     icon: Linkedin,
//   },
// ];

const socialLinks = [
  {
    label: "Facebook",
    href: "#",
    icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: "#",
    icon: FaInstagram,
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: FaLinkedinIn,
  },
//   {
//     label: "X",
//     href: "#",
//     icon: FaXTwitter,
//   },
];

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <Container>
        {/* Main footer */}
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#"
              className="inline-flex items-center gap-2"
              aria-label="EthioTravel Hub home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-lg font-bold">
                E
              </span>

              <span className="text-xl font-bold tracking-tight">
                EthioTravel
                <span className="text-teal-400"> Hub</span>
              </span>
            </a>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Discover Ethiopia through local experiences, trusted
              tourism providers, and personalized travel planning.
            </p>

            {/* Contact */}
            <div className="mt-6 space-y-3 text-sm text-slate-400">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-teal-400" />
                <span>Addis Ababa, Ethiopia</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-teal-400" />
                <span>hello@ethiotravelhub.com</span>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-7 flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 text-slate-400 transition hover:border-teal-500 hover:bg-teal-600 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}

              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 text-xs font-bold text-slate-400 transition hover:border-teal-500 hover:bg-teal-600 hover:text-white"
              >
                f
              </a>

              {/* X / Twitter */}
              {/* <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 text-xs font-bold text-slate-400 transition hover:border-teal-500 hover:bg-teal-600 hover:text-white"
              >
                X
              </a> */}
            </div>
          </div>

          {/* Explore */}
          <FooterColumn
            title="Explore"
            links={exploreLinks}
          />

          {/* Partners */}
          <FooterColumn
            title="For partners"
            links={partnerLinks}
          />

          {/* Support */}
          <FooterColumn
            title="Support"
            links={supportLinks}
          />
        </div>

        {/* Newsletter */}
        <div className="border-t border-slate-800 py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-lg font-semibold">
                Get travel inspiration
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Discover destinations and experiences worth exploring.
              </p>
            </div>

            <form
              className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
              onSubmit={(event) => event.preventDefault()}
            >
              <label
                htmlFor="footer-email"
                className="sr-only"
              >
                Email address
              </label>

              <input
                id="footer-email"
                type="email"
                placeholder="Your email address"
                className="h-11 min-w-0 flex-1 rounded-xl border border-slate-800 bg-slate-900 px-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
              />

              <button
                type="submit"
                className="h-11 rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white transition hover:bg-teal-500"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 border-t border-slate-800 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} EthioTravel Hub. All rights
            reserved.
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a
              href="#"
              className="transition hover:text-slate-300"
            >
              Privacy
            </a>

            <a
              href="#"
              className="transition hover:text-slate-300"
            >
              Terms
            </a>

            <a
              href="#"
              className="transition hover:text-slate-300"
            >
              Cookies
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

interface FooterColumnProps {
  title: string;
  links: Array<{
    label: string;
    href: string;
  }>;
}

function FooterColumn({
  title,
  links,
}: FooterColumnProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">
        {title}
      </h3>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            {link.href.startsWith("/") ? (
              <Link
                to={link.href}
                className="text-sm text-slate-400 transition hover:text-teal-400"
              >
                {link.label}
              </Link>
            ) : (
              <a
                href={link.href}
                className="text-sm text-slate-400 transition hover:text-teal-400"
              >
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}