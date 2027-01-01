// components/FertilityDoctorNearMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function FertilityDoctorNearMoradabad() {
  const faqs = [
    {
      q: "Where can I find a fertility doctor near Moradabad?",
      a: "Yes. Dr. Priyanka Pachauri is a woman fertility specialist practising in Moradabad.",
    },
    {
      q: "When should we start fertility treatment?",
      a: "After 12 months of trying, or after 6 months if the woman is 35 or older.",
    },
    {
      q: "Can PCOS patients conceive?",
      a: "Yes. Many conceive with lifestyle changes and ovulation induction.",
    },
    {
      q: "Are tests needed for the husband too?",
      a: "Yes. A semen analysis is a simple, important first test.",
    },
    {
      q: "Is IUI painful?",
      a: "Most women feel only mild discomfort, similar to a routine pelvic test.",
    },
    {
      q: "Do you advise IVF for everyone?",
      a: "No. IVF is advised only when it is likely to help you.",
    },
    {
      q: "Can fibroids or polyps be treated before trying again?",
      a: "Yes. Hysteroscopy or laparoscopy can remove them when needed.",
    },
    {
      q: "How do I book an appointment?",
      a: "Call +91 90797 65578 or WhatsApp +91 89796 70705.",
    },
  ];

  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row">
          <div className="order-1 flex-1">
            <section className="mb-12">
              <h1 className="mb-4 font-serif text-3xl text-gray-900">
                Fertility Doctor Near Moradabad – Compassionate Care by Dr. Priyanka Pachauri
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Start Your Family with Expert, Woman-Led Fertility Care
              </h2>

              <p className="mb-4 text-gray-700">
                Every couple dreams of the day they hear the words, “We are expecting.” When that day keeps getting delayed, the wait can bring worry, silence and unwanted advice from everyone around you.
              </p>

              <p className="mb-4 text-gray-700">
                If you are looking for a fertility doctor near Moradabad who will listen patiently and give honest answers, Dr. Priyanka Pachauri is here to help you understand your body and your options.
              </p>

              <p className="mb-4 text-gray-700">
                As a woman specialist, Dr. Priyanka understands how personal and sensitive these conversations are. Many patients tell us they feel comfortable speaking openly with her.
              </p>

              <p className="mb-4 text-gray-700">
                Her training combines obstetrics and gynaecology, an Advanced Fellowship in Infertility and laparoscopic surgery, so evaluation, medical treatment and surgical correction can be planned together.
              </p>

              <p className="text-gray-700">
                Our promise is simple: clear explanations, no unnecessary tests and a plan made for you and your partner.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                About Dr. Priyanka Pachauri
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Degrees: MBBS from Gajra Raja Medical College, Gwalior, and MS (Obstetrics & Gynaecology) from Sardar Patel Medical College, Bikaner.</li>
                <li>Fellowships: Minimal Access Surgery (FMAS), Laparoscopic Surgery and Infertility.</li>
                <li>Experience: More than 14 years of clinical practice in obstetrics, gynaecology and fertility care.</li>
                <li>Where she practises: Co-Founder and Consultant at Shree Advanced Urogynae Clinic, Moradabad, and Consultant Gynaecologist at Ujala Cygnus BrightStar Hospital, New Moradabad.</li>
                <li>Her approach: Her Health First. She believes every woman deserves time, respect and understanding, along with the best of modern medicine.</li>
                <li>Why it helps you: Because she also manages pregnancy and delivery, couples who succeed can continue with the same trusted doctor until their baby arrives.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Understanding Fertility: What Really Affects Your Chances
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Age:</strong> A woman’s egg quantity and quality gradually decline with age, especially after 35, which is why timely evaluation matters.
                </li>
                <li>
                  <strong>Ovulation:</strong> Regular release of a healthy egg is essential. Conditions such as PCOS and thyroid imbalance can disturb it.
                </li>
                <li>
                  <strong>Fallopian tubes and uterus:</strong> The tubes must be open and the uterine cavity healthy for sperm to meet the egg and for an embryo to implant.
                </li>
                <li>
                  <strong>Sperm health:</strong> Count, movement, shape and DNA quality all matter, and the male partner contributes to fertility as much as the woman.
                </li>
                <li>
                  <strong>Lifestyle:</strong> Weight, sleep, smoking, alcohol, stress and long-term illnesses can influence both partners’ fertility.
                </li>
                <li>
                  <strong>Timing:</strong> Intercourse in the fertile window, the few days before and on the day of ovulation, gives the best natural chance each month.
                </li>
              </ul>

              <p className="text-gray-700">
                Knowing which of these factors applies to you is the first step towards the right treatment.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Our Fertility Services
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Complete fertility evaluation for the woman and the man together.</li>
                <li>PCOS and ovulation disorder treatment with lifestyle guidance and medicines.</li>
                <li>Ovulation tracking and induction with ultrasound monitoring.</li>
                <li>Intrauterine Insemination (IUI) for suitable couples.</li>
                <li>IVF and ICSI when advanced treatment is recommended.</li>
                <li>Male infertility evaluation, including semen analysis and sperm DNA fragmentation testing.</li>
                <li>Hysteroscopy and laparoscopy to diagnose and treat uterine and pelvic causes of infertility.</li>
                <li>Recurrent miscarriage evaluation to look for treatable causes.</li>
                <li>Early pregnancy care and continued antenatal support once you conceive.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                PCOS and Fertility: Good News for Many Women
              </h2>

              <p className="mb-4 text-gray-700">
                PCOS is one of the most common reasons for irregular ovulation, but it is also one of the more treatable.
              </p>

              <p className="mb-4 text-gray-700">
                Typical signs include irregular or missed periods, acne, excess facial or body hair and weight gain, though some women have only delayed conception.
              </p>

              <p className="mb-4 text-gray-700">
                Treatment is built around your needs: gentle weight management, balanced nutrition, regular activity and, when required, ovulation-inducing medicines with careful ultrasound monitoring.
              </p>

              <p className="mb-4 text-gray-700">
                Many women with PCOS conceive with simple treatment. IUI or IVF is considered only if earlier steps do not work or other factors are present.
              </p>

              <p className="text-gray-700">
                Early treatment also protects long-term health, including blood sugar and menstrual regularity.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Endometriosis, Fibroids and Polyps: Hidden Barriers to Conception
              </h2>

              <p className="mb-4 text-gray-700">
                Endometriosis can cause painful periods, pelvic pain and adhesions that affect the ovaries and tubes. 3D laparoscopic excision may relieve pain and support fertility.
              </p>

              <p className="mb-4 text-gray-700">
                Fibroids that distort the uterine cavity can interfere with implantation. Laparoscopic myomectomy removes them while preserving the uterus.
              </p>

              <p className="mb-4 text-gray-700">
                Uterine polyps are small growths that may be removed through hysteroscopy, often as a day-care procedure, without any cuts.
              </p>

              <p className="mb-4 text-gray-700">
                Ovarian cysts may need monitoring or removal, and laparoscopic cystectomy aims to protect healthy ovarian tissue.
              </p>

              <p className="text-gray-700">
                Treating these problems first can sometimes allow natural conception or improve the outcome of later treatment.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Fertility After 35: Why Time Matters
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Women aged 35 and above should seek help after 6 months of trying, rather than waiting a full year.</li>
                <li>Egg reserve can be assessed through blood tests and ultrasound, which helps decide how quickly to proceed.</li>
                <li>Starting evaluation early does not mean you must start IVF. It simply gives you the information to choose wisely.</li>
                <li>Men’s fertility also changes with age, so semen testing should not be postponed.</li>
                <li>Our team gives realistic, respectful guidance and never makes age a source of blame.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Recurrent Miscarriage: Care with Compassion
              </h2>

              <p className="mb-4 text-gray-700">
                Losing a pregnancy is heartbreaking, and losing more than one can feel unbearable.
              </p>

              <p className="mb-4 text-gray-700">
                After two or more losses, a careful evaluation can look for hormonal, uterine, immune, genetic or lifestyle factors that may be treatable.
              </p>

              <p className="mb-4 text-gray-700">
                Many couples go on to have a healthy pregnancy with proper evaluation, early monitoring and close support.
              </p>

              <p className="text-gray-700">
                We provide counselling alongside medical care, because emotional healing matters as much as test results.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Expect in Your First Three Months
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Week 1, first consultation:</strong> Detailed history, examination if needed and a list of required tests. Please come together with your partner.
                </li>
                <li>
                  <strong>Weeks 1 to 2, basic investigations:</strong> Hormone tests, pelvic ultrasound and the male partner’s semen analysis.
                </li>
                <li>
                  <strong>Weeks 2 to 3, review and diagnosis:</strong> You receive a clear explanation of the likely cause and the plan you can choose from.
                </li>
                <li>
                  <strong>Month 1 to 2, treatment begins:</strong> Lifestyle correction, medicines for ovulation or treatment of the underlying condition.
                </li>
                <li>
                  <strong>Month 2 to 3, monitoring:</strong> Scans to track follicles and ovulation, with timed intercourse or IUI where suitable.
                </li>
                <li>
                  <strong>Month 3, reassessment:</strong> We review progress together. If needed, we discuss the next step, including IVF or surgery.
                </li>
              </ul>

              <p className="text-gray-700">
                Timelines vary for every couple, but you will always know what comes next.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Prepare for Your Visit: A Simple Checklist
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Note the first day of your last period and your usual cycle length.</li>
                <li>Bring previous prescriptions, blood reports, ultrasound scans and any semen report.</li>
                <li>Write down medicines, supplements and previous surgeries.</li>
                <li>Prepare questions for the doctor. No question is too small.</li>
                <li>Try to attend with your partner, since fertility is a shared journey.</li>
                <li>Wear comfortable clothes and arrive a little early so you can settle in.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Healthy Habits That Support Fertility
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Eat well:</strong> Include vegetables, fruit, whole grains, pulses and enough protein, and limit sugary and highly processed food.
                </li>
                <li>
                  <strong>Stay active:</strong> Aim for regular moderate activity, such as brisk walking, yoga or cycling, instead of extreme exercise.
                </li>
                <li>
                  <strong>Aim for a healthy weight:</strong> Being significantly underweight or overweight can disturb ovulation and sperm quality.
                </li>
                <li>
                  <strong>Avoid tobacco and limit alcohol:</strong> Both reduce fertility in women and men.
                </li>
                <li>
                  <strong>Sleep and manage stress:</strong> Seven to eight hours of sleep and relaxation habits help hormonal balance.
                </li>
                <li>
                  <strong>Take supplements only as advised:</strong> Folic acid is commonly recommended before conception, but follow your doctor’s advice.
                </li>
                <li>
                  <strong>Manage health conditions:</strong> Keep thyroid, diabetes and blood pressure under control.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Emotional Support on the Fertility Journey
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>It is normal to feel anxious, sad or frustrated while you wait for results or after a cycle that does not work.</li>
                <li>Talk openly with your partner and share how you feel, instead of carrying the pain alone.</li>
                <li>Limit comparisons and unsolicited advice from others, and protect your peace.</li>
                <li>We make time to answer your questions and discuss each step, so you do not have to guess what is happening.</li>
                <li>Reach out to a trusted friend or counsellor if the stress feels overwhelming.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Serving Moradabad and Nearby Areas
              </h2>

              <p className="mb-4 text-gray-700">
                Our clinic is at A2, near Old Roadways, Gandhi Nagar, Moradabad, and is convenient for couples from across the city.
              </p>

              <p className="mb-4 text-gray-700">
                We also welcome couples travelling from nearby towns and districts for specialist fertility consultation.
              </p>

              <p className="text-gray-700">
                Please call or WhatsApp before your visit, so we can confirm your appointment and suggest the right reports to bring.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Fertility Consultation Today
              </h2>

              <p className="mb-4 text-gray-700">
                Do not let another month pass in uncertainty. Speak with a caring specialist and get a clear plan for your family.
              </p>

              <p className="mb-4 text-gray-700">
                Phone: +91 90797 65578
              </p>

              <p className="mb-4 text-gray-700">
                WhatsApp: +91 89796 70705
              </p>

              <p className="mb-4 text-gray-700">
                Email: drpriyankagynaec@gmail.com
              </p>

              <p className="text-gray-700">
                Address: A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh 244001
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Contact Details
              </h2>

              <div className="rounded-2xl bg-[#F8F4EA] p-8 text-black">
                <div className="mb-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <Award className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Doctor</p>
                      <p>Dr. Priyanka Pachauri</p>
                      <p className="text-sm text-gray-600">
                        Consultant Obstetrician, Gynaecologist and Infertility Specialist
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <a
                        href="tel:+919079765578"
                        className="hover:underline"
                      >
                        +91 90797 65578
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">WhatsApp</p>
                      <a
                        href="https://wa.me/918979670705"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        +91 89796 70705
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Email</p>
                      <a
                        href="mailto:drpriyankagynaec@gmail.com"
                        className="break-all hover:underline"
                      >
                        drpriyankagynaec@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Clinic Address</p>
                      <p>
                        A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh 244001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Website</p>
                      <a
                        href="https://www.gynaecologistmoradabad.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all hover:underline"
                      >
                        www.gynaecologistmoradabad.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 transition hover:bg-blue-50"
                  >
                    <Phone className="mr-2 inline" size={18} />
                    Contact Us
                  </Link>

                  <Link
                    href="/services"
                    className="rounded-lg border-2 border-white px-6 py-3 font-semibold transition hover:bg-[#e181b5]"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Consultation
              </h2>

              <p className="mb-4 text-gray-700">
                Call +91 90797 65578 or send a WhatsApp message to +91 89796 70705 to request a fertility consultation.
              </p>

              <p className="text-gray-700">
                Visit us at A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh 244001.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                Frequently Asked Questions
              </h2>

              <div className="space-y-5">
                {faqs.map((faq) => (
                  <article
                    key={faq.q}
                    className="rounded-lg border border-gray-200 p-5"
                  >
                    <h3 className="mb-2 font-semibold text-gray-900">
                      {faq.q}
                    </h3>
                    <p className="text-gray-700">{faq.a}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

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