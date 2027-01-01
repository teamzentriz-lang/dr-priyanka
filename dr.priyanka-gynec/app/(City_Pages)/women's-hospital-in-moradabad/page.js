import React from "react";
import Link from "next/link";
import Content from "./Content";

export const metadata = {
  title: "Women’s Hospital in Moradabad | Dr. Priyanka Pachauri",

  description:
    "Looking for a women’s hospital in Moradabad? Get expert pregnancy care, normal delivery, IVF and laparoscopic surgery with Dr. Priyanka Pachauri. Book today.",

  keywords: [
    "women’s hospital in Moradabad",
    "best women’s hospital Moradabad",
    "ladies hospital in Moradabad",
    "maternity hospital in Moradabad",
    "gynaecology hospital Moradabad",
    "obstetrics and gynaecology hospital Moradabad",
    "hospital for delivery in Moradabad",
    "women’s healthcare Moradabad",
    "Dr. Priyanka Pachauri",
    "gynaecologist in Moradabad",
    "lady doctor in Moradabad",
    "pregnancy care Moradabad",
    "normal delivery Moradabad",
    "painless delivery Moradabad",
    "high-risk pregnancy care Moradabad",
    "IVF centre Moradabad",
    "fertility treatment Moradabad",
    "laparoscopic surgery Moradabad",
    "laparoscopic hysterectomy Moradabad",
    "endometriosis treatment Moradabad",
    "fibroid surgery Moradabad",
    "ovarian cyst surgery Moradabad",
    "hysteroscopy Moradabad",
    "PCOS treatment Moradabad",
    "antenatal care Moradabad",
    "women’s health clinic Moradabad",
  ],

  alternates: {
    canonical:
      "https://www.gynaecologistmoradabad.com/womens-hospital-in-moradabad",
  },

  openGraph: {
    title: "Women’s Hospital in Moradabad | Dr. Priyanka Pachauri",
    description:
      "Looking for a women’s hospital in Moradabad? Get expert pregnancy care, normal delivery, IVF and laparoscopic surgery with Dr. Priyanka Pachauri. Book today.",
    url: "https://www.gynaecologistmoradabad.com/womens-hospital-in-moradabad",
    siteName: "Dr. Priyanka Gynaec",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    site: "@DrPriyankaGynaec",
    title: "Women’s Hospital in Moradabad | Dr. Priyanka Pachauri",
    description:
      "Looking for a women’s hospital in Moradabad? Get expert pregnancy care, normal delivery, IVF and laparoscopic surgery with Dr. Priyanka Pachauri. Book today.",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

const internalLinks = [
  { label: "Pregnancy & Birthing", href: "/pregnancy-and-birthing" },
  { label: "Normal Delivery", href: "/normal-delivery" },
  { label: "Fertility & IVF", href: "/fertility-and-ivf" },
  { label: "Laparoscopy & Gynaecology", href: "/laparoscopy-and-gynaecology" },
  { label: "Endometriosis Surgery", href: "/endometriosis-surgery" },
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