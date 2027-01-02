// components/BestMaternityHospitalInMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function BestMaternityHospitalInMoradabad() {
  const faqs = [
    {
      q: "How do I choose a maternity hospital?",
      a: "Check the obstetrician’s experience, safety practices, communication and postnatal support.",
    },
    {
      q: "Do you support normal delivery?",
      a: "Yes, wherever it is medically safe.",
    },
    {
      q: "Is painless labour available?",
      a: "Yes. Epidural labour assistance can be discussed in advance.",
    },
    {
      q: "When is a caesarean advised?",
      a: "When it is safer for mother or baby, and the reasons are always explained.",
    },
    {
      q: "Can I have a normal delivery after a caesarean?",
      a: "Some women can, after careful assessment.",
    },
    {
      q: "Do you manage high-risk deliveries?",
      a: "Yes, with close monitoring and a personalised plan.",
    },
    {
      q: "Do you offer postnatal and newborn care?",
      a: "Yes, including feeding support and vaccinations.",
    },
    {
      q: "How do I book a consultation?",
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
                Best Maternity Hospital in Moradabad – Safe, Respectful Birth Care with Dr. Priyanka Pachauri
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Bringing Your Baby into the World with Confidence
              </h2>

              <p className="mb-4 text-gray-700">
                The day your baby is born is one you will remember forever. Choosing where and with whom you give birth is one of the biggest decisions of your pregnancy.
              </p>

              <p className="mb-4 text-gray-700">
                Families looking for the best maternity hospital in Moradabad want more than a building. They want a skilled doctor, safe practices, honest communication and a team that treats the mother with respect.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri, a Consultant Obstetrician and Gynaecologist, provides complete maternity care from antenatal visits to delivery and postnatal recovery.
              </p>

              <p className="mb-4 text-gray-700">
                She is a Consultant Gynaecologist at Ujala Cygnus BrightStar Hospital, New Moradabad, and consults at her clinic in Gandhi Nagar, Moradabad.
              </p>

              <p className="text-gray-700">
                Our philosophy is Her Health First: your safety, comfort and choices guide every decision.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Meet Your Maternity Doctor
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Education: MBBS from Gajra Raja Medical College, Gwalior, and MS in Obstetrics & Gynaecology from Sardar Patel Medical College, Bikaner.</li>
                <li>Advanced training: Minimal Access Surgery, Laparoscopic Surgery and Infertility, with over 14 years of clinical experience.</li>
                <li>Obstetric focus: Antenatal care, normal delivery, painless labour, caesarean birth, high-risk pregnancy and postnatal care.</li>
                <li>Continuity: The same trusted doctor who follows your pregnancy is the one planning your delivery, so there are no strangers at the most important moment.</li>
                <li>Style of care: Calm, patient and clear, with time for every question you and your family may have.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Choose the Best Maternity Hospital: A Practical Checklist
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Experienced obstetrician in charge:</strong> Ask who will personally manage your labour and delivery, not only who will see you during antenatal visits.
                </li>
                <li>
                  <strong>Safe birth practices:</strong> Look for continuous fetal monitoring, clear protocols for emergencies and honest discussion of when a caesarean is truly needed.
                </li>
                <li>
                  <strong>Options for pain relief:</strong> A good maternity team explains epidural and other comfort measures in advance.
                </li>
                <li>
                  <strong>Support for both normal and caesarean birth:</strong> The team should be comfortable and skilled with both, and willing to explain the reasons for each decision.
                </li>
                <li>
                  <strong>Preparedness for complications:</strong> Ask how high-risk situations, heavy bleeding or a baby who needs extra care are handled.
                </li>
                <li>
                  <strong>Transparent communication and costs:</strong> Clear explanations of the plan and expected charges prevent surprises later.
                </li>
                <li>
                  <strong>Respect and privacy:</strong> You should feel heard, comfortable and involved in decisions.
                </li>
                <li>
                  <strong>Postnatal and newborn support:</strong> Care should continue well after the baby is born.
                </li>
              </ul>

              <p className="text-gray-700">
                Remember: No hospital can promise a perfect outcome. The best choice is the one that is honest, skilled and prepared.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Families Trust Dr. Priyanka for Maternity Care
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Specialist-led delivery: Your care is planned and supervised by an experienced obstetrician, not left to chance.</li>
                <li>Preference for safe normal birth: Vaginal delivery is supported wherever it is medically possible, with preparation and labour support.</li>
                <li>Painless labour options: Epidural labour assistance can be discussed well before your due date.</li>
                <li>Electronic fetal monitoring: Continuous tracking of the baby’s heartbeat in labour supports timely decisions.</li>
                <li>Surgical expertise when needed: If a caesarean or another procedure becomes necessary, it is carried out with careful planning and full explanation.</li>
                <li>High-risk pregnancy experience: Preeclampsia, gestational diabetes, fetal growth restriction and previous caesarean are managed with close follow-up.</li>
                <li>Honest advice: You are told what is necessary and what is not, with no pressure.</li>
                <li>Complete family care: Newborn checks, growth tracking and IAP-recommended vaccinations are available through our paediatric care.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Your Birth Journey: From Due Date Planning to Delivery
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Birth Planning Before Labour
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>In the last weeks of pregnancy we discuss your preferences: normal delivery, pain relief, who you want with you and how you feel about a caesarean if it becomes necessary.</li>
                <li>We explain the signs of labour: regular painful contractions, leaking of fluid, bleeding or reduced baby movements.</li>
                <li>You will know when to call, when to come in and what to bring.</li>
                <li>A good plan is flexible, because labour can change direction and safety always comes first.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Early and Active Labour
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Early labour: Contractions are mild and irregular. Rest, drink fluids, and stay in touch with us.</li>
                <li>Active labour: Contractions become stronger and more regular. You will be assessed, monitored and supported at every step.</li>
                <li>Monitoring: The baby’s heartbeat and your progress are checked regularly, with electronic fetal monitoring where appropriate.</li>
                <li>Comfort: Breathing techniques, position changes and pain-relief options are offered as needed.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                The Birth of Your Baby
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Normal delivery: Supported by an experienced team, with guidance on pushing and protection of both mother and baby.</li>
                <li>Caesarean delivery: Performed when it is the safer choice, for example for fetal distress, breech position, placenta problems or stalled labour. The reason is explained to you and your family.</li>
                <li>Immediate newborn care: The baby is assessed, kept warm and, when safe, placed with the mother for early bonding and feeding.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                The First Hours and Days
              </h3>
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Monitoring of your bleeding, blood pressure, pain and recovery.</li>
                <li>Help with breastfeeding and comfortable positions.</li>
                <li>Guidance on baby care, bathing, cord care and sleep.</li>
                <li>Clear discharge advice, including medicines, warning signs and follow-up dates.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Normal Delivery vs Caesarean Section: Understanding Your Options
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Normal delivery benefits:</strong> Usually a quicker recovery, shorter stay and less surgical risk for the mother when it is safe.
                </li>
                <li>
                  <strong>When normal delivery may not be advised:</strong> Certain placenta positions, baby in unusual position, fetal distress or other medical conditions.
                </li>
                <li>
                  <strong>Caesarean benefits:</strong> A planned, controlled way to deliver when labour is unsafe or cannot progress.
                </li>
                <li>
                  <strong>Caesarean considerations:</strong> It is major abdominal surgery and needs longer recovery, so it should be done only for good reasons.
                </li>
                <li>
                  <strong>Trial of labour after a previous caesarean (VBAC):</strong> Some women may be suitable, depending on their history. We assess this carefully and discuss risks and benefits.
                </li>
              </ul>

              <p className="text-gray-700">
                Our approach: Safety decides the route of delivery, and we always explain why.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Painless Labour: Comfort Without Compromising Safety
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Epidural labour assistance can significantly reduce pain while you stay awake and able to participate in the birth.</li>
                <li>It is usually given once labour is established and suits many, though not all, women.</li>
                <li>Your doctor will explain benefits, possible side effects and who should avoid it.</li>
                <li>Other comfort measures include breathing exercises, movement, massage and support from a chosen companion.</li>
              </ul>

              <p className="text-gray-700">
                The goal is a calmer, more confident birth experience.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Special Care for High-Risk Deliveries
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Who may need it: Women with diabetes, high blood pressure, twins, a previous caesarean, a low-lying placenta, poor baby growth or other medical conditions.</li>
                <li>Extra planning: Timing and route of delivery are decided carefully, often with additional scans and tests.</li>
                <li>Close observation: Mother and baby are monitored more closely during and after delivery.</li>
                <li>Clear communication: Families receive honest explanations, not vague reassurance.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                First-Time Mothers: What You Should Know
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>It is normal to feel nervous. Write down your fears and ask about each one.</li>
                <li>Attend all antenatal visits and ask about antenatal classes, breathing practice and feeding preparation.</li>
                <li>Pack your hospital bag by 36 weeks: reports, clothes, sanitary pads, baby clothes and essentials.</li>
                <li>Learn to count baby movements and know when to call.</li>
                <li>Involve your partner and family so that everyone knows the plan.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Postnatal Care: Recovery Does Not End at Delivery
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Physical recovery: Follow-up after normal birth or caesarean, including wound care and bleeding checks.</li>
                <li>Breastfeeding support: Guidance on latch, positions, supply and common difficulties.</li>
                <li>Mental wellbeing: It is common to feel emotional after birth. Persistent sadness, anxiety or hopelessness deserves medical attention.</li>
                <li>Nutrition and rest: Balanced meals, fluids and support from family so that you can rest.</li>
                <li>Family planning: Safe contraception choices when you are ready.</li>
                <li>Newborn follow-up: Weight checks, feeding review and vaccinations on schedule.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Warning Signs After Delivery
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Heavy bleeding, soaking pads quickly or passing large clots.</li>
                <li>Fever, foul-smelling discharge or a painful, red or leaking wound.</li>
                <li>Severe headache, chest pain or breathlessness.</li>
                <li>Swelling, pain or redness in one leg.</li>
                <li>Baby who is very sleepy, not feeding, feverish or has breathing difficulty.</li>
              </ul>

              <p className="text-gray-700">
                Contact your doctor immediately or go to the nearest emergency facility.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Maternity Consultation Today
              </h2>

              <p className="mb-4 text-gray-700">
                Meet the doctor who will guide you through pregnancy and birth, and plan a delivery you can feel safe and confident about.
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
                      <a href="tel:+919079765578" className="hover:underline">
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
                Call +91 90797 65578 or send a WhatsApp message to +91 89796 70705 to request a maternity consultation.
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