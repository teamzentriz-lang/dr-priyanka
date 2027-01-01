// components/WomensHealthClinicInMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function WomensHealthClinicInMoradabad() {
  const faqs = [
    {
      q: "Where is Dr. Priyanka’s women’s health clinic in Moradabad?",
      a: "A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh 244001.",
    },
    {
      q: "How do I book an appointment?",
      a: "Call +91 90797 65578 or message on WhatsApp at +91 89796 70705.",
    },
    {
      q: "Does the clinic treat PCOS and irregular periods?",
      a: "Yes. We offer complete evaluation and treatment for PCOS, irregular periods and other menstrual disorders.",
    },
    {
      q: "Is normal delivery possible?",
      a: "Yes, wherever it is medically safe. Painless labour options are also available.",
    },
    {
      q: "Do you offer IVF and fertility treatment?",
      a: "Yes. Services include fertility evaluation, ovulation induction, IUI, IVF and ICSI.",
    },
    {
      q: "What is laparoscopic surgery and what are its benefits?",
      a: "It is keyhole surgery done through small cuts. It usually means less pain, less scarring and faster recovery.",
    },
    {
      q: "Do you treat high-risk pregnancy?",
      a: "Yes, including preeclampsia, gestational diabetes and fetal growth restriction.",
    },
    {
      q: "Is my consultation confidential?",
      a: "Yes. Your privacy and medical information are fully protected.",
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
                Women’s Health Clinic in Moradabad – Dr. Priyanka Pachauri
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Complete Women’s Healthcare Under One Roof
              </h2>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Gynaec is a dedicated women’s health clinic in Moradabad that supports women through every stage of life, from first periods and family planning to pregnancy, fertility treatment, surgery and menopause.
              </p>

              <p className="mb-4 text-gray-700">
                Our approach is simple: Her Health First. We listen before we advise and personalise before we prescribe, so your comfort, your choices and your voice stay at the centre of every decision.
              </p>

              <p className="mb-4 text-gray-700">
                The clinic combines modern technology, such as 3D laparoscopy, 3D/4D ultrasound and advanced fertility diagnostics, with warm, respectful, judgement-free care.
              </p>

              <p className="text-gray-700">
                Whether you need a routine checkup, treatment for a long-standing problem or a trusted doctor for your pregnancy, you can get complete guidance in one place, without running between different clinics.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Meet Dr. Priyanka Pachauri – Consultant Obstetrician, Gynaecologist & Infertility Specialist
              </h2>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri completed her MBBS from Gajra Raja Medical College (GRMC), Gwalior and her MS in Obstetrics & Gynaecology from Sardar Patel Medical College (SPMC), Bikaner.
              </p>

              <p className="mb-4 text-gray-700">
                She has advanced training through a Fellowship in Minimal Access Surgery (FMAS), a Fellowship in Laparoscopic Surgery and an Advanced Fellowship in Infertility.
              </p>

              <p className="mb-4 text-gray-700">
                She is Co-Founder and Consultant at Shree Advanced Urogynae Clinic, Moradabad, and a Consultant Gynaecologist at Ujala Cygnus BrightStar Hospital, New Moradabad.
              </p>

              <p className="mb-4 text-gray-700">
                Her areas of focus include antenatal and postnatal care, high-risk pregnancies, laparoscopic gynaecological surgery, infertility care and menstrual disorder treatment.
              </p>

              <p className="text-gray-700">
                Patients value her clear explanations, calm manner and technical skill in handling complex cases, which gives them confidence during high-risk pregnancies and difficult reproductive health journeys.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Choose Our Women’s Health Clinic in Moradabad?
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Specialist training in one doctor:</strong> Obstetrics, infertility and advanced laparoscopic surgery come together, so many conditions can be managed from diagnosis to treatment by the same trusted doctor.
                </li>
                <li>
                  <strong>Minimally invasive first:</strong> Where medically suitable, we prefer keyhole (laparoscopic) and hysteroscopic procedures, which usually mean smaller cuts or none at all, less pain and a quicker return to daily life.
                </li>
                <li>
                  <strong>Personalised treatment plans:</strong> No two women are alike. Your age, symptoms, medical history, family plans and preferences decide your treatment, not a fixed template.
                </li>
                <li>
                  <strong>Honest, transparent advice:</strong> You are told what is wrong, what your options are and what each option involves, so you can make an informed decision without pressure.
                </li>
                <li>
                  <strong>Continuous care and follow-up:</strong> Our team stays with you from the first consultation through every follow-up, building lasting trust through clear guidance and consistent support.
                </li>
                <li>
                  <strong>Privacy and respect:</strong> Sensitive concerns are handled with complete confidentiality in a comfortable, supportive setting.
                </li>
                <li>
                  <strong>Easy access:</strong> Our clinic is in Gandhi Nagar, Moradabad, and appointments can be booked quickly by phone or WhatsApp.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Our Women’s Health Services in Moradabad
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Gynaecology and Menstrual Health
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Evaluation and treatment of irregular, missed, heavy or painful periods, including hormonal and thyroid causes.</li>
                <li>Care for PCOS/PCOD, including lifestyle correction, hormonal assessment and medical treatment to restore regular cycles.</li>
                <li>Treatment of white discharge, vaginal and urinary infections, pelvic pain and painful intercourse.</li>
                <li>Management of fibroids, ovarian cysts, polyps and abnormal uterine bleeding with medicines, monitoring or surgery as needed.</li>
                <li>Adolescent gynaecology, preventive screening and menopause support for women in every age group.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Pregnancy, Antenatal Care and Birthing
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Structured antenatal care with regular trimester checkups, monitoring of blood pressure, weight and general wellbeing.</li>
                <li>Complete screening and scans: blood tests, double and quadruple marker screening, NIPT genetic testing, NT scan, anomaly scan, growth scans and fetal Doppler.</li>
                <li>3D/4D ultrasound to monitor your baby’s development and wellbeing.</li>
                <li>Personalised birth planning with pain-relief options so you know what to expect well before labour begins.</li>
                <li>Postnatal care for the mother’s recovery, feeding guidance and newborn support.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Normal Delivery and Painless Labour
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>We actively support safe vaginal birth wherever it is medically possible, with natural birthing preparation and pelvic assessment.</li>
                <li>Continuous electronic fetal monitoring is used during labour to keep track of your baby’s wellbeing.</li>
                <li>Painless epidural labour assistance is available to help you stay comfortable.</li>
                <li>If a caesarean becomes necessary for your safety or your baby’s, it is explained clearly and performed with careful planning.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                High-Risk Pregnancy Management
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Specialised monitoring for preeclampsia, gestational diabetes, fetal growth restriction (FGR), thyroid disease, previous miscarriage or previous caesarean.</li>
                <li>Close follow-up, timely scans and early action so that complications are identified and managed at the right time.</li>
                <li>Calm, supportive counselling for families, because a high-risk pregnancy can be stressful for everyone involved.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Fertility and IVF Treatment
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Comprehensive fertility evaluation for both partners, including hormonal diagnostics, ultrasound and semen analysis.</li>
                <li>Ovulation induction and Intrauterine Insemination (IUI) for suitable couples.</li>
                <li>In Vitro Fertilization (IVF) and ICSI when advanced treatment is recommended.</li>
                <li>Advanced support such as GERI time-lapse embryo monitoring and modern semen analysis with DNA fragmentation testing.</li>
                <li>Treatment of conditions that affect conception, such as PCOS, endometriosis, fibroids, polyps and tubal problems.</li>
                <li>Honest guidance at every step, with a plan matched to your age, medical history and goals.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Laparoscopic (Keyhole) Gynaecological Surgery
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Laparoscopic cystectomy: removal of ovarian cysts (dermoid, endometrioma, simple cysts) while protecting healthy ovarian tissue and fertility.</li>
                <li>Laparoscopic myomectomy: removal of uterine fibroids while preserving the uterus for future pregnancy.</li>
                <li>Laparoscopic hysterectomy (TLH): minimally invasive removal of the uterus for benign conditions, with smaller cuts, less blood loss and quicker recovery.</li>
                <li>Laparoscopic sterilization: permanent birth control as a short day-care procedure.</li>
                <li>High-definition 3D laparoscopy gives the surgeon a clear, magnified view, which supports precision and safety.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Diagnostic Hysteroscopy and Polypectomy
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Direct, camera-guided view of the uterine cavity to find the cause of abnormal bleeding or unexplained infertility.</li>
                <li>Detection of polyps, adhesions and uterine septum.</li>
                <li>Hysteroscopic polypectomy to remove polyps without cuts, usually as a day-care procedure, with the tissue sent for histopathology.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Endometriosis Surgery and Pelvic Pain Care
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Advanced 3D laparoscopic excision of endometriosis, chocolate cysts and pelvic adhesions.</li>
                <li>Ovarian preservation, with the aim of long-term pain relief and better fertility outcomes.</li>
                <li>Severe period pain is not something you must silently put up with. Early evaluation helps prevent years of discomfort.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Pelvic Floor and Prolapse Repair
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Laparoscopic sacrocolpopexy and sacrohysteropexy for uterine and vaginal vault prolapse.</li>
                <li>Uterus-sparing options where suitable, with pelvic floor reconstruction and bladder support to improve comfort and quality of life.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Paediatric Care
              </h3>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Newborn care and wellness checks, infant development tracking and IAP-recommended vaccination schedules.</li>
                <li>Treatment of common childhood infections, fevers and allergies, so the whole family can be cared for in one place.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Technology That Supports Better Care
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>3D laparoscopic systems for accurate, minimally invasive surgery with faster recovery.</li>
                <li>3D and 4D diagnostic ultrasound for pregnancy monitoring and gynaecological assessment.</li>
                <li>GERI time-lapse embryo monitoring to support embryo observation during IVF.</li>
                <li>Modern semen analysis and DNA fragmentation testing for a more complete male fertility assessment.</li>
              </ul>

              <p className="text-gray-700">
                Technology only helps when it is used wisely, so every test and procedure is recommended for a clear medical reason and explained to you first.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Visit a Gynaecologist?
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Your periods are irregular, very heavy, very painful or have stopped.</li>
                <li>You have pelvic pain, unusual discharge, itching, burning or recurring infections.</li>
                <li>You are planning a pregnancy, have a positive pregnancy test, or need regular antenatal checkups.</li>
                <li>You have been trying to conceive for 12 months (or 6 months if you are 35 or older).</li>
                <li>You have been diagnosed with fibroids, ovarian cysts, polyps, PCOS or endometriosis.</li>
                <li>You notice bleeding between periods, after intercourse or after menopause.</li>
                <li>You have urine leakage, a feeling of heaviness in the pelvis or symptoms of prolapse.</li>
                <li>You simply want a yearly women’s wellness checkup. Prevention and early detection make treatment simpler.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Expect During Your First Visit
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>A friendly start:</strong> Quick registration and a calm, private consultation.
                </li>
                <li>
                  <strong>A detailed conversation:</strong> Dr. Priyanka listens to your symptoms, medical history and concerns without hurrying you.
                </li>
                <li>
                  <strong>Focused examination and tests:</strong> Only the investigations that are actually needed, each explained in simple language.
                </li>
                <li>
                  <strong>A clear plan:</strong> You will understand your diagnosis, your treatment options and the expected timeline.
                </li>
                <li>
                  <strong>Follow-up support:</strong> We stay in touch so that you feel informed and supported throughout your treatment.
                </li>
              </ul>

              <p className="text-gray-700">
                Tip: Please bring your previous prescriptions, reports and ultrasound images, if you have them.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Consultation Today
              </h2>

              <p className="mb-4 text-gray-700">
                Your health deserves timely attention and a doctor you can trust. Book a consultation at our women’s health clinic in Moradabad and get expert, compassionate care designed around you.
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
                Book Your Appointment
              </h2>

              <p className="mb-4 text-gray-700">
                Call +91 90797 65578 or send a WhatsApp message to +91 89796 70705 to request an appointment.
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