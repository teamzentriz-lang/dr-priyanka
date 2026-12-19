import Hero from "@/components/Hero";
import TechShowcase from "@/components/TechShowcase";
import WhyTrust from "@/components/WhyTrust";
import MomentsSection from "@/components/MomentsSection";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import SpecialityScroll from "@/components/SpecialityScroll";
import HomeBlogs from "@/components/HomeBlogs";
import { services } from "@/data/site";

export const metadata = {
  title: "Best Gynaecologist in Moradabad – Dr. Priyanka Pachauri",
  description:
    "Dr. Priyanka Pachauri is a trusted gynaecologist in Moradabad specializing in antenatal & postnatal care, high-risk pregnancies, laparoscopic gynaecological surgery, and menstrual disorder treatment — known for empathetic, safe-motherhood focused care.",
  keywords: [
    "gynaecologist in Moradabad",
    "best gynaecologist Moradabad",
    "IVF centre Moradabad",
    "fertility specialist Moradabad",
    "laparoscopic surgeon Moradabad",
    "pregnancy care Moradabad",
    "Dr. Priyanka Pachauri",
  ],
  alternates: {
    canonical: "https://www.gynaecologistmoradabad.com/",
  },
  openGraph: {
    title: "Best Gynaecologist in Moradabad – Dr. Priyanka Pachauri",
    description:
      "Dr. Priyanka Pachauri is a trusted gynaecologist in Moradabad specializing in antenatal & postnatal care, high-risk pregnancies, laparoscopic gynaecological surgery, and menstrual disorder treatment — known for empathetic, safe-motherhood focused care.",
    url: "https://www.gynaecologistmoradabad.com/",
    siteName: "Dr. Priyanka Gynaec",
    images: [
      {
        url: "https://res.cloudinary.com/yu4j3qdc/image/upload/v1788252804/dr.priyanka.log-10kb.jpg",
        width: 1200,
        height: 630,
        alt: "Best Gynaecologist in Moradabad – Dr. Priyanka Pachauri",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Gynaecologist in Moradabad – Dr. Priyanka Pachauri",
    description:
      "Dr. Priyanka Pachauri is a trusted gynaecologist in Moradabad specializing in antenatal & postnatal care, high-risk pregnancies, laparoscopic gynaecological surgery, and menstrual disorder treatment — known for empathetic, safe-motherhood focused care.",
    images: [
      "https://res.cloudinary.com/yu4j3qdc/image/upload/v1788252804/dr.priyanka.log-10kb.jpg",
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },

  
  
};

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Her Story Section */}
      <section className="bg-cream pt-10 pb-0 lg:pt-12 lg:pb-0">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-start">

            {/* Left */}
            <div>
              <h2 className="font-display italic text-[#005c3c] text-[48px] md:text-[60px] lg:text-[65px] leading-[0.9] tracking-[-0.07em]">
               Her Journey, Our Care
              </h2>
            </div>

            {/* Right */}
            <div className="max-w-[640px]">
              <p className="text-[#24333B] text-[16px] md:text-[18px] leading-[1.2] font-light">
    
                At Dr. Priyanka Gynaecologist Moradabad, we believe every woman deserves compassionate care, personalized attention, and the confidence to make informed decisions about her health. From menstrual health and fertility concerns to pregnancy care, motherhood, and advanced gynaecological treatments, we stand beside you at every stage of life. By combining medical expertise, modern technology, and a warm, patient-first approach, we make your healthcare journey more comfortable, informed, and reassuring. Because your health is personal, and your care should be too..
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Specialities Scroll Section */}
      <SpecialityScroll services={services} />

      <TechShowcase />
      <WhyTrust />
      <MomentsSection />
      <Testimonials />
      <HomeBlogs />
      <CTASection />
    </>
  );
}