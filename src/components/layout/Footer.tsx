import Image from "next/image";
import Link from "next/link";
import { brand, footerLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-text text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <Link href="/" className="mb-4 inline-block">
              <Image
                src="/tanggy-logo.png"
                alt="Tanggy logo"
                width={140}
                height={140}
                className="h-20 w-auto rounded-xl bg-white p-2 object-contain"
              />
            </Link>
            <p className="font-script text-2xl text-brand-primary-light">
              {brand.tagline}
            </p>
            <p className="mt-3 text-sm text-white/60">
              Made with love for food lovers.
            </p>
          </div>

          {/* Quick Links & Legal & Support side-by-side on mobile */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8 md:col-span-2 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-brand-primary-light"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">
                Legal & Support
              </h3>
              <ul className="space-y-2 text-sm text-white/70">
                <li>
                  <Link
                    href="/about-us"
                    className="transition-colors hover:text-brand-primary-light"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="transition-colors hover:text-brand-primary-light"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="transition-colors hover:text-brand-primary-light"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact-us"
                    className="transition-colors hover:text-brand-primary-light"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="transition-colors hover:text-brand-primary-light"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/50">{brand.copyright}</p>
          <p className="text-sm text-white/50">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-brand-primary-light"
            >
              Privacy
            </Link>{" "}
            •{" "}
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-brand-primary-light"
            >
              Terms
            </Link>{" "}
            •{" "}
            <Link
              href="/contact-us"
              className="transition-colors hover:text-brand-primary-light"
            >
              Contact
            </Link>{" "}
            •{" "}
            <Link
              href="/faq"
              className="transition-colors hover:text-brand-primary-light"
            >
              FAQ
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
