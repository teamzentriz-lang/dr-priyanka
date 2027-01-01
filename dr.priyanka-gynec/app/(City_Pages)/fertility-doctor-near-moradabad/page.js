import React from "react";
import Link from "next/link";
import Content from "./Content";

export const metadata = {
  title: "Fertility Doctor Near Moradabad | Dr. Priyanka Pachauri",

  description:
    "Looking for a fertility doctor near Moradabad? Consult Dr. Priyanka Pachauri for PCOS, IUI, IVF and infertility care with clear, caring guidance. Book today.",

  keywords: [
    "fertility doctor near Moradabad",
    "lady fertility doctor Moradabad",
    "female fertility specialist near me",
    "best fertility doctor in Moradabad",
    "infertility specialist Moradabad",
    "fertility clinic near Moradabad",
    "infertility treatment for women",
    "infertility treatment for couples",
    "PCOS and pregnancy treatment Moradabad",
    "ovulation tracking Moradabad",
    "ovulation induction treatment",
    "IUI treatment Moradabad",
    "IVF treatment near Moradabad",
    "ICSI treatment Moradabad",
    "male infertility test Moradabad",
    "semen analysis near me",
    "sperm DNA fragmentation test",
    "low AMH treatment",
    "recurrent miscarriage treatment Moradabad",
    "endometriosis and fertility",
    "fibroid and fertility treatment",
    "hysteroscopy for infertility",
    "laparoscopy for infertility",
    "fertility after 35",
    "unexplained infertility treatment",
    "Dr. Priyanka Pachauri",
    "gynaecologist in Moradabad",
  ],

  alternates: {
    canonical:
      "https://www.gynaecologistmoradabad.com/fertility-doctor-near-moradabad",
  },

  openGraph: {
    title: "Fertility Doctor Near Moradabad | Dr. Priyanka Pachauri",
    description:
      "Looking for a fertility doctor near Moradabad? Consult Dr. Priyanka Pachauri for PCOS, IUI, IVF and infertility care with clear, caring guidance. Book today.",
    url: "https://www.gynaecologistmoradabad.com/fertility-doctor-near-moradabad",
    siteName: "Dr. Priyanka Gynaec",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    site: "@DrPriyankaGynaec",
    title: "Fertility Doctor Near Moradabad | Dr. Priyanka Pachauri",
    description:
      "Looking for a fertility doctor near Moradabad? Consult Dr. Priyanka Pachauri for PCOS, IUI, IVF and infertility care with clear, caring guidance. Book today.",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

const internalLinks = [
  { label: "Fertility & IVF", href: "/fertility-and-ivf" },
  { label: "Laparoscopy & Gynaecology", href: "/laparoscopy-and-gynaecology" },
  { label: "Endometriosis Surgery", href: "/endometriosis-surgery" },
  { label: "Diagnostic Hysteroscopy", href: "/diagnostic-hysteroscopy" },
  { label: "Pregnancy & Birthing", href: "/pregnancy-and-birthing" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const Page = () => {
  return (
    <div>
      <Content />

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 font-serif text-2xl text-gray-900">
            Explore Related Services
          </h2>

          <ul className="flex flex-wrap gap-3">
            {internalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 transition hover:border-[#e181b5] hover:text-[#c2186a]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Page;