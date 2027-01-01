// components/GynaecologistInMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function GynaecologistInMoradabad() {
  const faqs = [
    {
      q: "Who is a gynaecologist?",
      a: "A doctor who diagnoses and treats conditions of the female reproductive system.",
    },
    {
      q: "Can I visit during my period?",
      a: "Yes. Do not delay care for heavy bleeding or severe pain.",
    },
    {
      q: "Are irregular periods always due to PCOS?",
      a: "No. Thyroid problems, pregnancy, stress and other factors can also cause them.",
    },
    {
      q: "When should pregnancy check-ups begin?",
      a: "Book as soon as you get a positive pregnancy test.",
    },
    {
      q: "Is normal delivery possible after a caesarean?",
      a: "Sometimes. Your doctor must assess your individual suitability.",
    },
    {
      q: "Is IVF the first treatment for infertility?",
      a: "Not always. It depends on your age, diagnosis and history.",
    },
    {
      q: "Do all fibroids need surgery?",
      a: "No. Treatment depends on symptoms, size, location and pregnancy plans.",
    },
    {
      q: "Will laparoscopy leave scars?",
      a: "It usually leaves small scars that tend to fade with time.",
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
                Gynaecologist in Moradabad: Complete Women’s Healthcare by Dr. Priyanka Pachauri
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Trusted Care for Every Stage of a Woman’s Life
              </h2>

              <p className="mb-4 text-gray-700">
                Finding the right gynaecologist in Moradabad is an important decision, because you need a doctor who listens patiently, explains clearly and helps you feel comfortable discussing even the most personal health concerns.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Gynaec brings together gynaecology, pregnancy care, fertility treatment and laparoscopic surgery, so women can receive guidance for many different health needs from one dedicated team.
              </p>

              <p className="mb-4 text-gray-700">
                Whether you are a teenager with painful periods, a couple planning a family, an expectant mother or a woman approaching menopause, your care should match your age, symptoms, medical history and personal goals.
              </p>

              <p className="text-gray-700">
                Our approach is simple: understand your concern first, recommend only the investigations that are needed, discuss the available choices and help you make an informed decision without pressure.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Meet Dr. Priyanka Pachauri
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Qualifications and Training
              </h3>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri is a Consultant Obstetrician, Gynaecologist and Infertility Specialist who completed her MBBS from Gajra Raja Medical College, Gwalior, in 2012.
              </p>

              <p className="mb-4 text-gray-700">
                She earned her MS in Obstetrics and Gynaecology from Sardar Patel Medical College, Bikaner, in 2016, building a strong foundation in both pregnancy care and women’s reproductive health.
              </p>

              <p className="mb-6 text-gray-700">
                Her additional training includes a Fellowship in Minimal Access Surgery, a Fellowship in Laparoscopic Surgery and an Advanced Fellowship in Infertility.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Where She Practises
              </h3>

              <p className="mb-4 text-gray-700">
                Dr. Pachauri is Co-Founder and Consultant at Shree Advanced Urogynae Clinic in Moradabad, where she focuses on personalised care for women with a wide range of concerns.
              </p>

              <p className="text-gray-700">
                She also serves as a Consultant Gynaecologist at Ujala Cygnus BrightStar Hospital, New Moradabad.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Visit a Gynaecologist?
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Symptoms You Should Not Ignore
              </h3>

              <p className="mb-4 text-gray-700">
                Periods that are very heavy, last longer than usual, arrive irregularly or stop unexpectedly deserve medical evaluation, especially when they cause weakness, dizziness or disruption to your daily routine.
              </p>

              <p className="mb-4 text-gray-700">
                Severe menstrual cramps, ongoing pelvic pain or pain during intercourse should not be accepted as normal, as these symptoms may be linked to endometriosis, fibroids, infection or other conditions.
              </p>

              <p className="mb-4 text-gray-700">
                Unusual vaginal discharge, itching, a strong odour or burning while passing urine can have several causes, so proper assessment is safer than repeatedly using medicines without advice.
              </p>

              <p className="mb-6 text-gray-700">
                Bleeding after intercourse, between periods or after menopause should be checked promptly, even if it happens only once and you otherwise feel completely well.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Preventive Health Visits
              </h3>

              <p className="mb-4 text-gray-700">
                A routine consultation gives you the opportunity to discuss menstrual health, contraception, family planning, breast changes and lifestyle concerns before they become more difficult to manage.
              </p>

              <p className="text-gray-700">
                Ask your doctor when you should begin cervical cancer screening, how often it should be repeated and whether HPV vaccination is suitable for you or your daughter.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Menstrual Problems and PCOS Care
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Understanding Irregular Periods
              </h3>

              <p className="mb-4 text-gray-700">
                Irregular cycles may be associated with polycystic ovary syndrome, thyroid disorders, significant weight changes, stress, certain medicines, pregnancy or the natural transition towards menopause.
              </p>

              <p className="mb-6 text-gray-700">
                Keeping a record of your period dates, duration, flow and pain can help your gynaecologist understand the pattern and choose suitable blood tests or an ultrasound scan.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Managing PCOS
              </h3>

              <p className="mb-4 text-gray-700">
                PCOS can cause irregular periods, acne, unwanted facial hair, weight gain and difficulty conceiving, although every woman does not experience the same combination of symptoms.
              </p>

              <p className="mb-4 text-gray-700">
                Treatment is planned around your main concern and may include nutrition guidance, regular physical activity, cycle-regulating medicines, metabolic health checks or ovulation support when pregnancy is desired.
              </p>

              <p className="text-gray-700">
                Long-term follow-up matters because PCOS can also affect blood sugar, cholesterol and the health of the uterine lining.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Pregnancy and Birthing Care in Moradabad
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Antenatal Check-ups and Scans
              </h3>

              <p className="mb-4 text-gray-700">
                Pregnancy care ideally begins before conception, when you can review existing illnesses, current medicines, vaccinations and the need for folic acid supplements.
              </p>

              <p className="mb-4 text-gray-700">
                After a positive pregnancy test, an early consultation helps confirm the location and progress of the pregnancy, estimate the due date and plan your antenatal visits.
              </p>

              <p className="mb-4 text-gray-700">
                Regular check-ups include monitoring blood pressure, weight, laboratory results and baby’s growth, along with guidance on nutrition, activity, warning signs and emotional well-being.
              </p>

              <p className="mb-6 text-gray-700">
                Important assessments may include the nuchal translucency scan, anomaly scan, growth scans and Doppler studies, supported by advanced 3D and 4D ultrasound technology.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                High-Risk Pregnancy Management
              </h3>

              <p className="mb-4 text-gray-700">
                Women with high blood pressure, diabetes, thyroid disease, twin pregnancy, previous premature birth or recurrent pregnancy loss may need closer observation and a more detailed care plan.
              </p>

              <p className="mb-4 text-gray-700">
                Conditions such as preeclampsia, gestational diabetes and restricted fetal growth require timely monitoring so that treatment and delivery decisions can protect both mother and baby.
              </p>

              <p className="mb-6 text-gray-700">
                Seek emergency hospital care for vaginal bleeding, fluid leakage, severe abdominal pain, fits, severe headache, blurred vision, breathing difficulty, fever or reduced baby movements.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Normal Delivery, Caesarean and Postnatal Care
              </h3>

              <p className="mb-4 text-gray-700">
                A personalised birth plan allows you to discuss normal vaginal delivery, pain relief including epidural analgesia, and circumstances in which a caesarean section may become necessary.
              </p>

              <p className="mb-4 text-gray-700">
                Some women can attempt vaginal birth after a previous caesarean, but suitability depends on the earlier surgery, present pregnancy and availability of emergency support.
              </p>

              <p className="text-gray-700">
                After delivery, follow-up care supports physical recovery, breastfeeding, contraception choices and maternal mental health, which deserves as much attention as the baby’s well-being.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Fertility, IUI and IVF Treatment
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                When to Seek Fertility Advice
              </h3>

              <p className="mb-4 text-gray-700">
                Couples are generally advised to seek evaluation after 12 months of regular unprotected intercourse without pregnancy, or after six months when the woman is over 35.
              </p>

              <p className="mb-6 text-gray-700">
                Earlier consultation is sensible if you have very irregular periods, known endometriosis, blocked tubes, repeated miscarriages or a previously identified sperm-related problem.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Evaluation of Both Partners
              </h3>

              <p className="mb-4 text-gray-700">
                Female assessment may include hormonal tests, AMH, antral follicle count, ultrasound and tubal evaluation to understand ovulation, ovarian reserve and reproductive anatomy.
              </p>

              <p className="mb-6 text-gray-700">
                Male fertility is equally important, and semen analysis, DNA fragmentation testing or further assessment may help identify factors that affect the chances of conception.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Personalised Treatment Options
              </h3>

              <p className="mb-4 text-gray-700">
                Depending on the diagnosis, treatment may involve timed intercourse, ovulation induction, follicular monitoring or intrauterine insemination before more advanced options are considered.
              </p>

              <p className="mb-4 text-gray-700">
                IVF and ICSI may be recommended for tubal disease, significant male factor infertility, unsuccessful earlier treatment or other specific reproductive challenges.
              </p>

              <p className="mb-4 text-gray-700">
                Fertility services also include blastocyst culture, embryo freezing and GERI time-lapse monitoring, which lets embryologists observe development without repeatedly removing embryos from the incubator.
              </p>

              <p className="text-gray-700">
                No clinic can guarantee pregnancy, because outcomes depend on age, egg and sperm quality, medical conditions and many other individual factors.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Advanced 3D Laparoscopic Gynaecological Surgery
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                What Is Laparoscopy?
              </h3>

              <p className="mb-4 text-gray-700">
                Laparoscopy is a keyhole technique in which a camera and fine instruments are introduced through small incisions, usually measuring around 5 to 10 millimetres.
              </p>

              <p className="mb-4 text-gray-700">
                A 3D camera system provides depth perception during surgery, which can help the surgeon work carefully around delicate pelvic structures.
              </p>

              <p className="mb-6 text-gray-700">
                Compared with open surgery, laparoscopy often means less pain, smaller scars, a shorter hospital stay and quicker recovery, although it is not suitable for every patient.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Conditions and Procedures
              </h3>

              <p className="mb-4 text-gray-700">
                Laparoscopic myomectomy removes selected uterine fibroids while preserving the uterus, making it an option to discuss for women who wish to retain fertility.
              </p>

              <p className="mb-4 text-gray-700">
                Ovarian cystectomy removes a cyst while aiming to conserve healthy ovarian tissue, whereas endometriosis surgery treats disease that may cause pain or affect conception.
              </p>

              <p className="mb-4 text-gray-700">
                Total laparoscopic hysterectomy removes the uterus when appropriate, after careful discussion of symptoms, alternative treatments, future fertility and the expected effects of surgery.
              </p>

              <p className="mb-6 text-gray-700">
                Sacrocolpopexy supports the vaginal vault or uterus in selected women with pelvic organ prolapse, while laparoscopic sterilisation offers permanent contraception for those certain about their choice.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Recovery After Surgery
              </h3>

              <p className="mb-4 text-gray-700">
                Many patients resume light daily activities within a week after minor keyhole procedures, but recovery after hysterectomy, myomectomy or prolapse repair usually takes several weeks.
              </p>

              <p className="text-gray-700">
                Follow your surgeon’s advice about lifting, exercise, driving, intercourse and wound care, and report fever, increasing pain, heavy bleeding or discharge without delay.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Diagnostic Hysteroscopy and Polyp Removal
              </h2>

              <p className="mb-4 text-gray-700">
                Diagnostic hysteroscopy uses a slender telescope passed through the cervix to examine the inside of the uterus without making an abdominal incision.
              </p>

              <p className="mb-4 text-gray-700">
                It may be advised for abnormal bleeding, suspected polyps, certain fertility concerns or unclear findings on an ultrasound examination.
              </p>

              <p className="text-gray-700">
                Hysteroscopic polypectomy removes polyps under direct vision, and the removed tissue may be sent for laboratory examination to confirm its nature.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Adolescent, Menopause and Family Care
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Teenagers and Young Women
              </h3>

              <p className="mb-6 text-gray-700">
                Adolescents may need support for painful or irregular periods, acne, heavy bleeding or menstrual hygiene, ideally in a private, respectful and reassuring environment.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Menopause Support
              </h3>

              <p className="mb-6 text-gray-700">
                Hot flushes, disturbed sleep, mood changes and vaginal dryness can affect quality of life, and suitable lifestyle measures or medical treatment can be discussed individually.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Paediatric Services
              </h3>

              <p className="text-gray-700">
                Paediatric consultations, childhood vaccinations and newborn care are also available, giving families convenient support after the journey of pregnancy and birth.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Expect at Your First Consultation
              </h2>

              <p className="mb-4 text-gray-700">
                Bring previous prescriptions, test results, scan reports and discharge summaries, along with a list of medicines, allergies and the dates of your recent periods.
              </p>

              <p className="mb-4 text-gray-700">
                Write down your questions beforehand, so that concerns about pain, fertility, treatment choices, costs or recovery are not forgotten during the appointment.
              </p>

              <p className="text-gray-700">
                You may ask why a test or procedure is being recommended, what alternatives exist, what risks are involved and what happens if you choose to wait.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                About Dr. Priyanka Pachauri — Gynaecologist in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                If you are searching for a trusted gynaecologist in Moradabad, Dr. Priyanka Pachauri offers consultation for menstrual problems, PCOS, pregnancy care, infertility, fibroids, ovarian cysts, endometriosis and laparoscopic gynaecological surgery.
              </p>

              <p className="mb-4 text-gray-700">
                Her clinic brings together pregnancy care, fertility treatment and minimally invasive surgery, allowing women to discuss different health concerns with one dedicated team.
              </p>

              <p className="text-gray-700">
                The clinic focuses on clear communication, appropriate investigations and personalised treatment planning according to each patient’s symptoms, medical history and reproductive goals.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Contact Details of Dr. Priyanka Gynaec, Moradabad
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
                      <p className="font-semibold">Call</p>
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
                        A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh – 244001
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
                Book Your Gynaecology Appointment in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Visit Dr. Priyanka Gynaec at A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh 244001.
              </p>

              <p className="text-gray-700">
                Call +91 90797 65578 or send a WhatsApp message to +91 89796 70705 to request an appointment or ask for directions.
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