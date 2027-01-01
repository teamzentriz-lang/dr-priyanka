// components/WomensHospitalInMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function WomensHospitalInMoradabad() {
  const faqs = [
    {
      q: "Is Dr. Priyanka Pachauri associated with a hospital in Moradabad?",
      a: "Yes. She is a Consultant Gynaecologist at Ujala Cygnus BrightStar Hospital, New Moradabad.",
    },
    {
      q: "Where can I consult Dr. Priyanka?",
      a: "At A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh 244001.",
    },
    {
      q: "Do you provide normal delivery and painless labour?",
      a: "Yes, wherever it is medically safe, with epidural pain-relief options.",
    },
    {
      q: "Do you manage high-risk pregnancies?",
      a: "Yes, including preeclampsia, gestational diabetes and fetal growth restriction.",
    },
    {
      q: "Do you offer IVF and fertility treatment?",
      a: "Yes. Services include ovulation induction, IUI, IVF and ICSI.",
    },
    {
      q: "Which surgeries are done by laparoscopy?",
      a: "Cyst removal, myomectomy, hysterectomy, endometriosis surgery, prolapse repair and sterilization.",
    },
    {
      q: "How do I book an appointment?",
      a: "Call +91 90797 65578 or WhatsApp +91 89796 70705.",
    },
    {
      q: "Is my information kept confidential?",
      a: "Yes. Your privacy and medical records are fully protected.",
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
                Women’s Hospital in Moradabad – Expert Care by Dr. Priyanka Pachauri
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Trusted Hospital-Based Women’s Healthcare in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Choosing the right women’s hospital in Moradabad is one of the most important health decisions a woman and her family can make, whether it is for a safe delivery, a fertility journey or a planned surgery.
              </p>

              <p className="mb-4 text-gray-700">
                Under the guidance of Dr. Priyanka Pachauri, a Consultant Obstetrician, Gynaecologist and Infertility Specialist, women receive complete care that covers consultation, diagnosis, treatment, surgery and follow-up.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka practises as a Consultant Gynaecologist at Ujala Cygnus BrightStar Hospital, New Moradabad, and is Co-Founder and Consultant at Shree Advanced Urogynae Clinic, Moradabad. Consultations are available at our clinic in Gandhi Nagar.
              </p>

              <p className="mb-4 text-gray-700">
                Our philosophy is Her Health First: we listen before we advise, personalise before we prescribe and keep her comfort, choices and voice at the centre of every decision.
              </p>

              <p className="text-gray-700">
                This page explains the hospital-level services available, how care is planned and what you can expect, so you can decide with confidence.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Meet the Doctor Leading Your Care
              </h2>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri completed her MBBS at Gajra Raja Medical College, Gwalior (2012) and her MS in Obstetrics & Gynaecology at Sardar Patel Medical College, Bikaner (2016).
              </p>

              <p className="mb-4 text-gray-700">
                She has advanced training in Minimal Access Surgery (FMAS), Laparoscopic Surgery and Infertility, which allows pregnancy, fertility and surgical care to be planned by the same specialist.
              </p>

              <p className="mb-4 text-gray-700">
                Her work covers antenatal and postnatal care, high-risk pregnancies, laparoscopic gynaecological surgery, infertility treatment and menstrual disorders, with over 14 years of clinical experience.
              </p>

              <p className="mb-4 text-gray-700">
                Patients value her calm, empathetic manner, her clear explanations in simple language and her technical skill in complex cases.
              </p>

              <p className="text-gray-700">
                Having one trusted specialist across your journey means fewer repeated explanations, better continuity and decisions based on your complete history.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Look for in a Women’s Hospital
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>A specialist-led team:</strong> Qualified obstetricians and gynaecologists who personally guide your care, not just assistants.
                </li>
                <li>
                  <strong>A complete range of services:</strong> Pregnancy, delivery, fertility, surgery and preventive care available through one coordinated plan.
                </li>
                <li>
                  <strong>Modern, minimally invasive options:</strong> Keyhole surgery and endoscopic procedures that reduce pain and shorten recovery.
                </li>
                <li>
                  <strong>Transparent communication:</strong> Clear explanations of diagnosis, options, expected recovery and costs before you decide.
                </li>
                <li>
                  <strong>Respect and privacy:</strong> A setting where you can discuss sensitive concerns openly and without judgement.
                </li>
                <li>
                  <strong>Continuity of care:</strong> Follow-up that continues long after the consultation or procedure.
                </li>
              </ul>

              <p className="text-gray-700">
                We built our services around each of these points.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Women Across Moradabad Choose Dr. Priyanka’s Care
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Training in obstetrics, laparoscopy and infertility:</strong> A rare combination that supports women at many stages of life.
                </li>
                <li>
                  <strong>Minimally invasive approach first:</strong> Where medically suitable, we choose 3D laparoscopic and hysteroscopic techniques, which usually mean smaller cuts or none, less pain and quicker return to routine.
                </li>
                <li>
                  <strong>Personalised treatment plans:</strong> Age, medical history, symptoms, family plans and preferences decide your plan, not a fixed template.
                </li>
                <li>
                  <strong>Honest advice:</strong> You are told what is necessary and what is not, so you never feel pushed into a test or procedure.
                </li>
                <li>
                  <strong>Consistent support:</strong> Our team stays with you from the first consultation through every follow-up.
                </li>
                <li>
                  <strong>Family-friendly care:</strong> Paediatric consultations, newborn care and vaccinations help the whole family get care in one connected network.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Pregnancy and Maternity Care
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Antenatal Care for a Safe Pregnancy
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Regular trimester checkups with monitoring of blood pressure, weight, anaemia and general wellbeing.</li>
                <li>Blood tests, double and quadruple marker screening and NIPT genetic testing, as advised for your stage and risk.</li>
                <li>Ultrasound scans including NT scan, anomaly scan, growth scans and fetal Doppler, with 3D/4D imaging to monitor your baby.</li>
                <li>Guidance on nutrition, supplements, exercise, sleep and warning signs during pregnancy.</li>
                <li>Early identification of problems so that action can be taken at the right time.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Normal Delivery and Painless Labour
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>We support safe vaginal birth wherever medically possible, with natural birthing preparation and pelvic assessment.</li>
                <li>Continuous electronic fetal monitoring during labour helps track your baby’s wellbeing.</li>
                <li>Painless epidural labour assistance is available to help you stay comfortable.</li>
                <li>A personalised birth plan is discussed in advance, so you know what to expect and feel prepared.</li>
                <li>If a caesarean is needed for your safety or your baby’s, the reasons are explained clearly and the surgery is carefully planned.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                High-Risk Pregnancy Management
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Specialised monitoring for preeclampsia, gestational diabetes, fetal growth restriction (FGR), thyroid disease, previous miscarriage or previous caesarean section.</li>
                <li>Closer follow-up, timely scans and clear action plans for every stage of pregnancy.</li>
                <li>Calm counselling for you and your family, because a high-risk pregnancy can feel stressful.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Postnatal Care
              </h3>
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Checkups for the mother’s recovery after normal delivery or caesarean section.</li>
                <li>Guidance on breastfeeding, nutrition, rest and emotional wellbeing after childbirth.</li>
                <li>Newborn checks, growth tracking and IAP-recommended vaccination schedules through our paediatric care.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Fertility and IVF Treatment
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>A complete fertility evaluation for both partners, including hormonal diagnostics, ultrasound and semen analysis.</li>
                <li>Ovulation induction and Intrauterine Insemination (IUI) for suitable couples.</li>
                <li>IVF and ICSI where advanced treatment is recommended.</li>
                <li>Advanced support such as GERI time-lapse embryo monitoring and modern semen analysis with DNA fragmentation testing.</li>
                <li>Treatment of conditions that affect conception, including PCOS, endometriosis, fibroids, polyps and tubal problems.</li>
                <li>An honest, step-by-step plan based on your age, medical history and goals, with realistic expectations at every stage.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Advanced Laparoscopic and Gynaecological Surgery
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Why Keyhole Surgery?
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Laparoscopy uses a few small cuts and a high-definition camera instead of one large incision.</li>
                <li>Typical benefits include less pain, less blood loss, smaller scars and faster recovery, though suitability depends on your condition.</li>
                <li>3D laparoscopic systems give the surgeon a magnified, depth-accurate view for precise work.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Procedures We Offer
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Laparoscopic cystectomy:</strong> Removal of ovarian cysts (dermoid, endometrioma, simple cysts) while protecting healthy ovarian tissue and fertility.
                </li>
                <li>
                  <strong>Laparoscopic myomectomy:</strong> Removal of fibroids while preserving the uterus for future pregnancy, with careful multi-layer suturing for healing.
                </li>
                <li>
                  <strong>Laparoscopic hysterectomy (TLH):</strong> Minimally invasive removal of the uterus for benign conditions, with options to preserve the ovaries where appropriate.
                </li>
                <li>
                  <strong>Endometriosis surgery:</strong> 3D laparoscopic excision of endometriosis, chocolate cysts and adhesions for pain relief and better fertility outcomes.
                </li>
                <li>
                  <strong>Laparoscopic sacrocolpopexy:</strong> Repair of uterine and vaginal vault prolapse, including uterus-sparing options where suitable.
                </li>
                <li>
                  <strong>Laparoscopic sterilization:</strong> Permanent birth control performed as a short day-care procedure.
                </li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Hysteroscopy Services
              </h3>
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Diagnostic hysteroscopy: A camera-guided look inside the uterus to find causes of abnormal bleeding or unexplained infertility.</li>
                <li>Hysteroscopic polypectomy: Removal of uterine polyps without cuts, usually as day care, with tissue sent for histopathology.</li>
                <li>Detection of adhesions and uterine septum that may affect fertility.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Common Women’s Health Problems We Treat
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Irregular, heavy, painful or missed periods and other menstrual disorders.</li>
                <li>PCOS/PCOD, including hormonal evaluation, lifestyle correction and medical treatment.</li>
                <li>Fibroids, ovarian cysts, endometriosis, adenomyosis and uterine polyps.</li>
                <li>White discharge, vaginal infections, urinary infections and pelvic pain.</li>
                <li>Pelvic organ prolapse and pelvic floor problems.</li>
                <li>Infertility, recurrent miscarriage and difficulty in conceiving.</li>
                <li>Perimenopause and menopause-related symptoms.</li>
                <li>Family planning and contraception counselling.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Technology That Supports Safer Care
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>3D laparoscopic surgical systems for accurate, minimally invasive procedures.</li>
                <li>3D and 4D diagnostic ultrasound for pregnancy and gynaecology assessment.</li>
                <li>GERI time-lapse embryo monitoring for IVF support.</li>
                <li>Modern semen analysis and DNA fragmentation testing for a complete fertility assessment.</li>
              </ul>

              <p className="text-gray-700">
                Technology is used with judgement: every test and procedure is recommended for a clear medical reason and explained to you first.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Your Care Journey: Step by Step
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Step 1, consultation:</strong> A detailed, private conversation about your symptoms, history and concerns.
                </li>
                <li>
                  <strong>Step 2, diagnosis:</strong> Focused examination and only the tests that are truly needed, explained in simple language.
                </li>
                <li>
                  <strong>Step 3, treatment plan:</strong> You receive clear options, benefits, risks and expected recovery time, and you decide with our guidance.
                </li>
                <li>
                  <strong>Step 4, treatment or procedure:</strong> Medicines, counselling or surgery are carried out with careful planning and consent.
                </li>
                <li>
                  <strong>Step 5, recovery and follow-up:</strong> Written advice, scheduled follow-ups and easy access to the team for your questions.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Visit?
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>You are planning a pregnancy, have a positive pregnancy test or need regular antenatal care.</li>
                <li>You have been trying to conceive for 12 months (6 months if you are 35 or older).</li>
                <li>Your periods are irregular, very heavy or very painful.</li>
                <li>You have persistent pelvic pain, unusual discharge, or bleeding between periods or after intercourse.</li>
                <li>You have been told you have fibroids, a cyst, polyps, endometriosis or a prolapse.</li>
                <li>You want a yearly women’s wellness checkup. Early detection makes treatment simpler.</li>
              </ul>

              <p className="text-gray-700">
                Seek urgent medical help for heavy bleeding, severe abdominal pain or reduced baby movements in pregnancy. Do not wait for an appointment.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Appointment Today
              </h2>

              <p className="mb-4 text-gray-700">
                Your health and your family’s wellbeing deserve expert, compassionate care. Book a consultation and let us guide you at every step.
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
                Call +91 90797 65578 or send a WhatsApp message to +91 89796 70705 to request a consultation.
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