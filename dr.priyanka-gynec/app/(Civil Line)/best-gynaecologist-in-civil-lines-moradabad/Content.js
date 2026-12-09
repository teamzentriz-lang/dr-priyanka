import Link from "next/link";
import {
  Award,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function BestGynaecologist() {
  const faqs = [
    {
      q: "Who is the best gynaecologist in Civil Lines, Moradabad?",
      a: "The best gynaecologist is one with the right experience who listens, explains clearly and practises ethically. Dr. Priyanka provides complete womens healthcare in Civil Lines, Moradabad. Book a consultation and see whether it is the right fit for you.",
    },
    {
      q: "Is there a female gynaecologist available in Civil Lines?",
      a: "Yes. Dr. Priyanka is a lady gynaecologist, so you can discuss your concerns comfortably.",
    },
    {
      q: "What problems does a gynaecologist treat?",
      a: "Periods and hormonal problems, pregnancy and delivery, infertility, PCOS, infections, fibroids and cysts, contraception and menopause.",
    },
    {
      q: "Do I need an appointment?",
      a: "Appointments are recommended to reduce your waiting time. Call +91 90797 65578 or message us on WhatsApp.",
    },
    {
      q: "When should I see a doctor after a positive pregnancy test?",
      a: "As early as possible, ideally in the first few weeks, to start antenatal care and the right supplements.",
    },
    {
      q: "Is it okay to visit a gynaecologist when I am on my period?",
      a: "For most concerns, yes, but some tests, such as a Pap smear, are better done when you are not bleeding. You can call and ask before your visit.",
    },
    {
      q: "Will my information be kept confidential?",
      a: "Yes. Your privacy and confidentiality are respected.",
    },
    {
      q: "Can unmarried girls consult a gynaecologist?",
      a: "Absolutely. Period problems, PCOS, pain or hygiene concerns can be discussed by any woman or girl, in confidence and without judgement.",
    },
    {
      q: "Do I need to bring anything to my appointment?",
      a: "Bring previous reports, scans, a list of current medicines and the date of your last period.",
    },
    {
      q: "How do I book an appointment?",
      a: "Call +91 90797 65578, message on WhatsApp, or fill in the booking form on this page.",
    },
  ];

  return (
    <main className="bg-white">
      <Banner />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px]">
          {/* Main Content */}
          <div className="order-1 min-w-0 space-y-10">
            {/* Introduction */}
            <section>
              <h1 className="mb-5 text-3xl font-bold leading-tight text-[#74122E] sm:text-4xl">
                Best Gynaecologist in Civil Lines, Moradabad
              </h1>

              <p className="mb-4 leading-8 text-gray-700">
                Trusted, Compassionate Womens Healthcare with Dr. Priyanka
              </p>

              <p className="mb-4 leading-8 text-gray-700">
                Choosing a gynaecologist is a deeply personal decision. You
                want someone who is skilled, but also someone who listens,
                respects your privacy and explains things honestly. Whether you
                are a teenager with period problems, a newly married woman, an
                expecting mother or a woman in midlife, the right doctor makes
                all the difference.
              </p>

              <p className="leading-8 text-gray-700">
                If you are searching for the{" "}
                <strong>
                  best gynaecologist in Civil Lines, Moradabad
                </strong>
                , Dr. Priyanka offers complete womens healthcare under one
                roof, from pregnancy and delivery to PCOS, infertility,
                menstrual problems and menopause, with care that is clear,
                private and personal.
              </p>

              <p className="mt-4 leading-8 text-gray-700">
                📞 Book an appointment: +91 90797 65578 | 📍 A2, near Old
                Roadways, Gandhi Nagar, Civil Lines, Moradabad
              </p>
            </section>

            {/* What Makes Best */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What Makes a Gynaecologist the Best for You?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                The best doctor is not always the most advertised one. When
                choosing a gynaecologist, look for:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  Relevant qualifications and experience in the problem you are
                  facing
                </li>
                <li>
                  A doctor who listens and does not rush the consultation
                </li>
                <li>
                  Clear, honest explanations of your diagnosis and options
                </li>
                <li>
                  Ethical practice, meaning only necessary tests, medicines and
                  procedures
                </li>
                <li>
                  Privacy and comfort, especially for sensitive concerns
                </li>
                <li>
                  Easy access and follow-up, so you are never left alone with
                  your questions
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                These are the principles that guide care at Dr. Priyankas
                clinic.
              </p>
            </section>

            {/* Meet Doctor */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Meet Dr. Priyanka: Gynaecologist in Moradabad
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Dr. Priyanka is a gynaecologist and obstetrician providing care
                for women at every stage of life in Civil Lines, Moradabad.
                Her approach is simple: listen carefully, diagnose accurately,
                treat ethically and explain clearly.
              </p>

              <p className="leading-8 text-gray-700">
                Patients visit from Civil Lines and across Moradabad because
                they want a doctor who treats them as a person, not just a
                case file.
              </p>
            </section>

            {/* Why Patients Choose */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Why Patients Choose Dr. Priyanka
              </h2>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Complete womens healthcare in one place
                  </h3>
                  <p className="leading-7 text-gray-700">
                    From teenage health to pregnancy to menopause, you do not
                    need to go from clinic to clinic.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    A private, judgement-free environment
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Many women hesitate to discuss intimate concerns. Here, you
                    can speak openly and comfortably.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Clear communication in Hindi or English
                  </h3>
                  <p className="leading-7 text-gray-700">
                    You will understand your reports, diagnosis and treatment
                    plan without confusing medical jargon.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Personalised treatment
                  </h3>
                  <p className="leading-7 text-gray-700">
                    No two women are alike. Your age, health history, lifestyle
                    and goals shape your care.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Ethical, evidence-based practice
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Tests and treatments are advised only when needed, and you
                    will always be told why.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Support through every stage of life
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Adolescence, marriage, pregnancy, motherhood, perimenopause
                    and beyond.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Convenient location in Civil Lines
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Easy to reach from Civil Lines and nearby areas of
                    Moradabad.
                  </p>
                </div>
              </div>
            </section>

            {/* Services */}
            <section>
              <h2 className="mb-5 text-2xl font-bold text-[#74122E]">
                Our Gynaecology and Obstetrics Services
              </h2>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Pregnancy Care and Antenatal Check-ups
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Regular monitoring, scans, nutrition guidance and
                    preparation for delivery, so you feel supported through all
                    nine months.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    High Risk Pregnancy Care
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Close monitoring for conditions such as gestational
                    diabetes, high blood pressure, thyroid disorders, twin
                    pregnancy, previous miscarriage or C-section, and pregnancy
                    after 35.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Normal Delivery and C-Section
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Safe delivery planning based on your medical needs. The
                    method is chosen for the safety of mother and baby, not for
                    convenience.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Postnatal Care
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Recovery support, breastfeeding guidance, contraception
                    advice and emotional wellbeing after delivery.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Irregular, Delayed and Painful Periods
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Accurate diagnosis of the cause and treatment aimed at
                    restoring a healthy cycle.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Heavy Bleeding and Anaemia
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Evaluation of excessive menstrual bleeding and correction of
                    related weakness or low haemoglobin.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    PCOS / PCOD Treatment
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Lifestyle, diet and medical management, including support if
                    you wish to conceive.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Infertility Evaluation and Treatment
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Assessment for both partners where needed, ovulation
                    tracking and guidance on suitable treatment options.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Fibroids, Ovarian Cysts and Endometriosis
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Ultrasound-based evaluation and advice on medical or
                    surgical management when required.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    White Discharge, Vaginal Infections and UTIs
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Prompt diagnosis and treatment of common infections that
                    affect comfort and health.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Family Planning and Contraception
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Counselling on safe, suitable methods for your situation.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Adolescent Gynaecology
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Guidance for teenage girls on period problems, hygiene,
                    PCOS and growth concerns.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Premarital and Preconception Counselling
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Planning ahead for a healthy marriage and pregnancy.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Menopause and Perimenopause Care
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Relief from hot flushes, mood changes, bone health concerns
                    and sleep problems.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Pap Smear and Cervical Screening
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Preventive screening to detect problems early, when they
                    are easiest to treat.
                  </p>
                </div>
              </div>
            </section>

            {/* When to Visit */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                When Should You Visit a Gynaecologist?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Many women delay a visit out of hesitation. Please consult a
                gynaecologist if you have:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Irregular, missed, very heavy or painful periods</li>
                <li>A positive pregnancy test, or you are planning pregnancy</li>
                <li>Difficulty conceiving after 6 to 12 months of trying</li>
                <li>Unusual or foul-smelling vaginal discharge</li>
                <li>Pelvic pain, or pain during intercourse</li>
                <li>Burning during urination or repeated infections</li>
                <li>A lump, swelling or pain in the lower abdomen</li>
                <li>Bleeding between periods or after intercourse</li>
                <li>Symptoms of menopause affecting your daily life</li>
                <li>
                  Not had a routine check-up or Pap smear in the last 3 years
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                A routine visit once a year is a healthy habit, not only when
                something is wrong.
              </p>
            </section>

            {/* First Visit */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What to Expect at Your First Visit
              </h2>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>A warm, unhurried conversation:</strong> You share
                  your concerns, and the doctor listens.
                </li>
                <li>
                  <strong>Examination, only if and when necessary:</strong>{" "}
                  Everything is explained first, and your comfort comes first.
                </li>
                <li>
                  <strong>Tests and scans:</strong> Only what is clinically
                  required.
                </li>
                <li>
                  <strong>A clear diagnosis:</strong> In simple language.
                </li>
                <li>
                  <strong>Your treatment plan:</strong> Medicines, lifestyle
                  guidance and follow-up schedule.
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                You will leave with answers, not more confusion.
              </p>
            </section>

            {/* Health Tips */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Womens Health Tips from Your Gynaecologist
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                General guidance only. Please follow your own doctors advice.
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Get a gynaecological check-up at least once a year</li>
                <li>
                  Eat a balanced diet with iron, calcium, protein and folic
                  acid
                </li>
                <li>
                  Stay active with at least 30 minutes of exercise most days
                </li>
                <li>Maintain good menstrual and genital hygiene</li>
                <li>
                  Do not ignore unusual symptoms, because early treatment is
                  easier
                </li>
                <li>
                  Avoid self-medication, especially hormone and emergency pills
                </li>
                <li>Get screened for cervical health as advised</li>
                <li>Prioritise sleep and manage stress</li>
                <li>
                  Plan your pregnancy and start folic acid before conceiving
                </li>
              </ul>
            </section>

            {/* Myths */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Common Myths About Womens Health
              </h2>

              <div className="space-y-5">
                <div>
                  <p className="font-semibold text-red-700">
                    Myth: Only pregnant or married women need a gynaecologist.
                  </p>
                  <p className="leading-7 text-gray-700">
                    <strong>Fact:</strong> Women of every age can consult for
                    periods, hormones, infections and preventive care.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: Normal delivery is always possible and C-section is
                    always a choice.
                  </p>
                  <p className="leading-7 text-gray-700">
                    <strong>Fact:</strong> The safest method depends on medical
                    factors. Your doctor will guide you honestly.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: White discharge is always a disease.
                  </p>
                  <p className="leading-7 text-gray-700">
                    <strong>Fact:</strong> Some discharge is normal. A change in
                    colour, smell or itching needs evaluation.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: PCOS means you can never have a baby.
                  </p>
                  <p className="leading-7 text-gray-700">
                    <strong>Fact:</strong> Many women with PCOS conceive with
                    the right treatment and guidance.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: A Pap smear is painful and only for older women.
                  </p>
                  <p className="leading-7 text-gray-700">
                    <strong>Fact:</strong> It is a quick, simple screening test
                    that can prevent serious problems.
                  </p>
                </div>
              </div>
            </section>

            {/* Patient Value */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What Patients Value Most
              </h2>

              <p className="leading-8 text-gray-700">
                Women who visit us tell us what matters most: being listened
                to, being treated with respect, and receiving honest advice.
                That is what we aim to give every patient, every time.
              </p>
            </section>

            {/* Appointment CTA */}
            <section className="rounded-2xl bg-[#F8F4EA] p-6 sm:p-8">
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Book Your Appointment Today
              </h2>

              <p className="mb-6 leading-8 text-gray-700">
                Your health deserves attention, respect and expert care. If you
                are looking for the best gynaecologist in Civil Lines,
                Moradabad, take the first step today. A single conversation can
                bring clarity and relief.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+919079765578"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#8F1738] px-6 py-3 font-semibold text-white transition hover:bg-[#74122E]"
                >
                  <Phone size={18} />
                  Call Now
                </a>

                <a
                  href="https://wa.me/918979670705"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#8F1738] px-6 py-3 font-semibold text-[#8F1738] transition hover:bg-white"
                >
                  WhatsApp Us
                </a>
              </div>
            </section>

            {/* Contact Card */}
            <section className="rounded-2xl bg-[#F8F4EA] p-6 sm:p-8">
              <h2 className="mb-6 text-2xl font-bold text-[#74122E]">
                Contact Dr. Priyanka Gynaec
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <Award className="mt-1 shrink-0 text-[#8F1738]" size={21} />
                  <div>
                    <h3 className="font-semibold text-gray-900">Doctor</h3>
                    <p className="text-gray-700">Dr. Priyanka Pachauri</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1 shrink-0 text-[#8F1738]" size={21} />
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <a
                      href="tel:+919079765578"
                      className="text-gray-700 hover:text-[#8F1738]"
                    >
                      +91 90797 65578
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1 shrink-0 text-[#8F1738]" size={21} />
                  <div>
                    <h3 className="font-semibold text-gray-900">WhatsApp</h3>
                    <a
                      href="https://wa.me/918979670705"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-700 hover:text-[#8F1738]"
                    >
                      +91 89796 70705
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-1 shrink-0 text-[#8F1738]" size={21} />
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <a
                      href="mailto:drpriyankagynaec@gmail.com"
                      className="break-all text-gray-700 hover:text-[#8F1738]"
                    >
                      drpriyankagynaec@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 shrink-0 text-[#8F1738]" size={21} />
                  <div>
                    <h3 className="font-semibold text-gray-900">Address</h3>
                    <p className="text-gray-700">
                      A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar
                      Pradesh – 244001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="mt-1 shrink-0 text-[#8F1738]" size={21} />
                  <div>
                    <h3 className="font-semibold text-gray-900">Website</h3>
                    <a
                      href="https://www.gynaecologistmoradabad.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-gray-700 hover:text-[#8F1738]"
                    >
                      www.gynaecologistmoradabad.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="rounded-lg bg-[#8F1738] px-6 py-3 font-semibold text-white transition hover:bg-[#74122E]"
                >
                  Book Appointment
                </Link>

                <Link
                  href="/services"
                  className="rounded-lg border border-[#8F1738] px-6 py-3 font-semibold text-[#8F1738] transition hover:bg-white"
                >
                  Our Services
                </Link>
              </div>
            </section>

            {/* FAQs */}
            <section>
              <h2 className="mb-6 text-2xl font-bold text-[#74122E]">
                Frequently Asked Questions (FAQs)
              </h2>

              <div className="space-y-4">
                {faqs.map((faq) => (
                  <article
                    key={faq.q}
                    className="rounded-xl border border-gray-200 p-5"
                  >
                    <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                      {faq.q}
                    </h3>
                    <p className="leading-7 text-gray-700">{faq.a}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Enquiry Form */}
          <aside className="order-2 w-full lg:w-[380px] xl:w-[420px]">
            <div className="space-y-6 lg:sticky lg:top-28">
              <LandingEnquiryForm />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}