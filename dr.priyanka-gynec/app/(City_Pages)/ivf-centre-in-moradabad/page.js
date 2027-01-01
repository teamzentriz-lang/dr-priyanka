import React from "react";
import Link from "next/link";
import Content from "./Content";

export const metadata = {
  title: "IVF Centre in Moradabad | Dr. Priyanka Pachauri",

  description:
    "Looking for an IVF centre in Moradabad? Dr. Priyanka Pachauri offers fertility evaluation, IUI, IVF and ICSI with honest guidance and caring support. Book now.",

  keywords: [
    "IVF centre in Moradabad",
    "best IVF centre Moradabad",
    "IVF treatment in Moradabad",
    "IVF doctor in Moradabad",
    "fertility specialist Moradabad",
    "infertility specialist in Moradabad",
    "fertility clinic Moradabad",
    "infertility treatment Moradabad",
    "ICSI treatment Moradabad",
    "IUI treatment Moradabad",
    "test tube baby centre Moradabad",
    "IVF cost in Moradabad",
    "male infertility treatment Moradabad",
    "female infertility treatment Moradabad",
    "PCOS and infertility treatment Moradabad",
    "endometriosis and infertility Moradabad",
    "ovulation induction Moradabad",
    "semen analysis Moradabad",
    "DNA fragmentation test Moradabad",
    "hysteroscopy for infertility Moradabad",
    "laparoscopy for infertility Moradabad",
    "Dr. Priyanka Pachauri",
    "gynaecologist in Moradabad",
    "women’s health clinic Moradabad",
    "fertility evaluation Moradabad",
    "how to get pregnant Moradabad",
    "IVF specialist near me",
  ],

  alternates: {
    canonical:
      "https://www.gynaecologistmoradabad.com/ivf-centre-in-moradabad",
  },

  openGraph: {
    title: "IVF Centre in Moradabad | Dr. Priyanka Pachauri",
    description:
      "Looking for an IVF centre in Moradabad? Dr. Priyanka Pachauri offers fertility evaluation, IUI, IVF and ICSI with honest guidance and caring support. Book now.",
    url: "https://www.gynaecologistmoradabad.com/ivf-centre-in-moradabad",
    siteName: "Dr. Priyanka Gynaec",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    site: "@DrPriyankaGynaec",
    title: "IVF Centre in Moradabad | Dr. Priyanka Pachauri",
    description:
      "Looking for an IVF centre in Moradabad? Dr. Priyanka Pachauri offers fertility evaluation, IUI, IVF and ICSI with honest guidance and caring support. Book now.",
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
  { label: "PCOS & Infertility", href: "/blog/pcos-and-infertility" },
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