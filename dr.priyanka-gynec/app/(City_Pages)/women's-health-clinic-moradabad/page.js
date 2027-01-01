import React from "react";
import Link from "next/link";
import Content from "./Content";

export const metadata = {
  title: "Women’s Health Clinic in Moradabad | Dr. Priyanka Pachauri",

  description:
    "Visit Dr. Priyanka Pachauri’s women’s health clinic in Moradabad for pregnancy care, fertility & IVF, laparoscopic surgery and PCOS treatment. Book today.",

  keywords: [
    "women’s health clinic Moradabad",
    "gynaecologist in Moradabad",
    "best gynaecologist Moradabad",
    "Dr. Priyanka Pachauri",
    "lady doctor in Moradabad",
    "female gynaecologist Moradabad",
    "pregnancy care Moradabad",
    "antenatal care Moradabad",
    "normal delivery Moradabad",
    "high-risk pregnancy specialist Moradabad",
    "fertility specialist Moradabad",
    "IVF centre Moradabad",
    "infertility treatment Moradabad",
    "laparoscopic surgeon Moradabad",
    "laparoscopic hysterectomy Moradabad",
    "endometriosis treatment Moradabad",
    "PCOS treatment Moradabad",
    "fibroid treatment Moradabad",
    "ovarian cyst surgery Moradabad",
    "hysteroscopy Moradabad",
    "irregular periods treatment Moradabad",
    "menstrual disorder treatment",
    "obstetrician and gynaecologist Moradabad",
    "women’s healthcare Moradabad",
    "gynae doctor near me Moradabad",
  ],

  alternates: {
    canonical:
      "https://www.gynaecologistmoradabad.com/womens-health-clinic-in-moradabad",
  },

  openGraph: {
    title: "Women’s Health Clinic in Moradabad | Dr. Priyanka Pachauri",
    description:
      "Visit Dr. Priyanka Pachauri’s women’s health clinic in Moradabad for pregnancy care, fertility & IVF, laparoscopic surgery and PCOS treatment. Book today.",
    url: "https://www.gynaecologistmoradabad.com/womens-health-clinic-in-moradabad",
    siteName: "Dr. Priyanka Gynaec",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    site: "@DrPriyankaGynaec",
    title: "Women’s Health Clinic in Moradabad | Dr. Priyanka Pachauri",
    description:
      "Visit Dr. Priyanka Pachauri’s women’s health clinic in Moradabad for pregnancy care, fertility & IVF, laparoscopic surgery and PCOS treatment. Book today.",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

const Page = () => {
  return (
    <div>
      <Content />

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 font-serif text-2xl text-gray-900">
            Explore Related Services
          </h2>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-gray-700">
            <li>
              <Link
                href="/fertility-and-ivf"
                className="hover:text-blue-600 hover:underline"
              >
                Fertility & IVF
              </Link>
            </li>
            <li>
              <Link
                href="/pregnancy-and-birthing"
                className="hover:text-blue-600 hover:underline"
              >
                Pregnancy & Birthing
              </Link>
            </li>
            <li>
              <Link
                href="/laparoscopy-and-gynaecology"
                className="hover:text-blue-600 hover:underline"
              >
                Laparoscopy & Gynaecology
              </Link>
            </li>
            <li>
              <Link
                href="/endometriosis-surgery"
                className="hover:text-blue-600 hover:underline"
              >
                Endometriosis Surgery
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-blue-600 hover:underline"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                href="/blog/pcos"
                className="hover:text-blue-600 hover:underline"
              >
                PCOS Blog
              </Link>
            </li>
            <li>
              <Link
                href="/blog/endometriosis"
                className="hover:text-blue-600 hover:underline"
              >
                Endometriosis Blog
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Page;