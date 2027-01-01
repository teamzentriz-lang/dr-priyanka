// components/FemaleGynaecologistInMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function FemaleGynaecologistInMoradabad() {
  const faqs = [
    {
      q: "Is there a female gynaecologist at this clinic?",
      a: "Yes. Dr. Priyanka Pachauri is the consulting gynaecologist.",
    },
    {
      q: "Can I book without a referral?",
      a: "You can contact the clinic directly to request an appointment.",
    },
    {
      q: "Can my mother accompany me?",
      a: "Yes. You can also request private time with the doctor.",
    },
    {
      q: "Should I cancel if my period starts?",
      a: "Call first. Many consultations can still go ahead.",
    },
    {
      q: "Is an ultrasound needed at every visit?",
      a: "No. It depends on your symptoms and medical needs.",
    },
    {
      q: "Can PCOS affect fertility?",
      a: "It can, but many women conceive with suitable care.",
    },
    {
      q: "Can white discharge be normal?",
      a: "Yes, if there is no unusual smell, colour or irritation.",
    },
    {
      q: "Can I discuss contraception privately?",
      a: "Yes. Ask for a confidential discussion during your consultation.",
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
                Female Gynaecologist in Moradabad: Private and Compassionate Care for Women
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Healthcare Where You Can Speak Openly
              </h2>

              <p className="mb-4 text-gray-700">
                Many women delay a medical visit because they feel shy discussing periods, discharge, intimacy or pregnancy, and speaking with a female gynaecologist in Moradabad may help them describe their concerns with greater ease.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri provides gynaecology, obstetric and fertility care with an empathetic approach, giving attention to both the physical symptoms and the worries that often come with them.
              </p>

              <p className="mb-4 text-gray-700">
                You do not need to know the medical name of your problem before booking, because simply explaining what has changed, when it began and how it affects you is a good starting point.
              </p>

              <p className="mb-4 text-gray-700">
                Good care is built on privacy, respectful language, informed consent and enough explanation for you to take part confidently in decisions about your own body.
              </p>

              <p className="text-gray-700">
                Family members can be a valuable source of support, but the woman receiving care should have the chance to share sensitive information privately if she wishes.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                About Dr. Priyanka Pachauri
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Professional Background
              </h3>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri is a Consultant Obstetrician, Gynaecologist and Infertility Specialist who holds an MBBS from Gwalior and an MS in Obstetrics and Gynaecology from Bikaner.
              </p>

              <p className="mb-4 text-gray-700">
                Her further training includes fellowships in Minimal Access Surgery and Laparoscopic Surgery, together with an Advanced Fellowship in Infertility.
              </p>

              <p className="mb-6 text-gray-700">
                She is Co-Founder and Consultant at Shree Advanced Urogynae Clinic and also serves as a Consultant at Ujala Cygnus BrightStar Hospital in Moradabad.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Approach to Patient Care
              </h3>

              <p className="mb-4 text-gray-700">
                The guiding idea of the practice is to listen before advising and to personalise care before prescribing, so that treatment reflects the woman’s health, circumstances and priorities.
              </p>

              <p className="text-gray-700">
                Areas of focus include pregnancy, high-risk obstetric care, menstrual disorders, fertility and minimally invasive surgery.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Your Comfort and Privacy During a Visit
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                The First Conversation
              </h3>

              <p className="mb-4 text-gray-700">
                Your consultation usually begins with questions about periods, previous illnesses, surgeries, pregnancies, medicines, allergies and family history.
              </p>

              <p className="mb-4 text-gray-700">
                Some questions about sexual activity or contraception may feel personal, but honest answers help the doctor choose safe tests and avoid missing a possible pregnancy or infection.
              </p>

              <p className="mb-6 text-gray-700">
                If you are uncomfortable speaking in front of a relative, politely ask for a few minutes alone with your doctor.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Examination and Consent
              </h3>

              <p className="mb-4 text-gray-700">
                A physical or internal examination is not needed at every appointment, and your doctor should explain why it is being suggested before you agree.
              </p>

              <p className="mb-4 text-gray-700">
                You may ask for a female attendant, request a pause or decline an examination, while discussing how that decision could affect diagnosis.
              </p>

              <p className="text-gray-700">
                Unmarried women should mention their sexual history privately, allowing the doctor to select an appropriate examination or scan without assumptions.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Care for Menstrual and Hormonal Concerns
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                What Is Normal and What Needs Attention?
              </h3>

              <p className="mb-4 text-gray-700">
                Adult cycles commonly occur every 21 to 35 days and bleeding usually lasts up to about seven days, although some variation can happen from month to month.
              </p>

              <p className="mb-4 text-gray-700">
                Arrange a consultation if periods repeatedly fall outside this pattern, disturb your routine or change noticeably from what has been usual for you.
              </p>

              <p className="mb-6 text-gray-700">
                Very heavy bleeding with fainting, breathlessness or marked weakness needs urgent medical attention, particularly if there is any possibility of pregnancy.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Period Pain and Endometriosis
              </h3>

              <p className="mb-4 text-gray-700">
                Mild cramps are common, but pain that keeps you in bed or is not relieved by your usual measures deserves a careful evaluation.
              </p>

              <p className="mb-4 text-gray-700">
                Pelvic pain during intercourse, bowel movements or urination around periods can be a clue to endometriosis, although other conditions can cause similar symptoms.
              </p>

              <p className="mb-6 text-gray-700">
                Treatment may include medicines, hormonal options or laparoscopic surgery, depending on symptom severity, scan findings and plans for pregnancy.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                PCOD and PCOS
              </h3>

              <p className="mb-4 text-gray-700">
                Irregular cycles, acne, unwanted hair growth, hair thinning or weight changes may lead your doctor to evaluate for PCOS and rule out thyroid or hormonal problems.
              </p>

              <p className="mb-4 text-gray-700">
                An ultrasound finding of many small follicles does not by itself confirm PCOS, which is why symptoms and blood tests are considered together.
              </p>

              <p className="text-gray-700">
                Care may combine realistic food and activity changes with medicines for cycle control, skin concerns, blood sugar or ovulation.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Intimate Health Concerns Women Often Hesitate to Discuss
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Discharge, Itching and Burning
              </h3>

              <p className="mb-4 text-gray-700">
                Normal discharge changes through the menstrual cycle, but a strong smell, unusual colour, itching, soreness or pelvic pain may indicate a problem that needs testing.
              </p>

              <p className="mb-6 text-gray-700">
                Avoid douching or applying strong intimate washes, as these can irritate the area and disturb the natural balance of vaginal bacteria.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Pain During Intimacy
              </h3>

              <p className="mb-4 text-gray-700">
                Painful intercourse can be related to dryness, infection, pelvic muscle tension, endometriosis or other causes, and it is a valid medical concern rather than something to silently endure.
              </p>

              <p className="mb-6 text-gray-700">
                The discussion can proceed at your pace, with treatment directed towards the cause as well as your comfort and emotional well-being.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Bladder Leakage and Prolapse
              </h3>

              <p className="mb-4 text-gray-700">
                Leaking urine while coughing or laughing, a sudden urge to pass urine or a vaginal bulge can occur after childbirth or with age.
              </p>

              <p className="mb-4 text-gray-700">
                Depending on the assessment, options may include pelvic floor exercises, lifestyle measures, medicines, a vaginal support device or surgery.
              </p>

              <p className="text-gray-700">
                Sacrocolpopexy, a laparoscopic procedure for selected cases of prolapse, is among the surgical services offered.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Contraception and Family Planning
              </h2>

              <p className="mb-4 text-gray-700">
                Your choice of contraception should consider age, health, breastfeeding, migraine, blood pressure, smoking and how soon you may want another pregnancy.
              </p>

              <p className="mb-4 text-gray-700">
                Condoms help reduce the risk of sexually transmitted infections, while pills, injections and intrauterine devices offer other ways to prevent or space pregnancies.
              </p>

              <p className="mb-4 text-gray-700">
                Laparoscopic sterilisation is intended to be permanent, so it should be chosen only after careful thought about future wishes and reversible alternatives.
              </p>

              <p className="text-gray-700">
                After unprotected intercourse, contact a doctor quickly about emergency contraception, because its effectiveness depends on timely use.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Female Doctor for Pregnancy Care in Moradabad
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                From Positive Test to Delivery
              </h3>

              <p className="mb-4 text-gray-700">
                Early antenatal care helps establish your due date, review existing medicines and identify conditions that may require closer monitoring.
              </p>

              <p className="mb-4 text-gray-700">
                Regular visits can include blood pressure checks, blood and urine tests, nutrition advice and scans to follow your baby’s development.
              </p>

              <p className="mb-4 text-gray-700">
                Women with diabetes, hypertension, thyroid disease, twins or earlier pregnancy complications may receive a more closely supervised care plan.
              </p>

              <p className="mb-6 text-gray-700">
                Delivery planning includes discussion of normal birth, epidural pain relief, previous caesarean history and situations where surgery may be safer.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Recovery After Childbirth
              </h3>

              <p className="mb-4 text-gray-700">
                Postnatal visits are a chance to discuss bleeding, stitches or caesarean wound healing, bladder control, breastfeeding, sleep and contraception.
              </p>

              <p className="mb-4 text-gray-700">
                Persistent sadness, intense worry, difficulty bonding or thoughts of self-harm should be shared immediately, as prompt support protects both mother and baby.
              </p>

              <p className="mb-6 text-gray-700">
                Heavy bleeding, fever, chest pain, breathing difficulty, severe headache or a painful swollen leg after delivery requires emergency assessment.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Support After Miscarriage
              </h3>

              <p className="mb-4 text-gray-700">
                Bleeding or cramping in early pregnancy does not always mean miscarriage, but it should be assessed promptly to check the pregnancy and rule out an ectopic location.
              </p>

              <p className="mb-4 text-gray-700">
                Pregnancy loss can affect emotions as deeply as physical health, and you deserve clear explanations without blame or pressure.
              </p>

              <p className="text-gray-700">
                Follow-up may cover recovery, contraception, readiness for another pregnancy and whether repeated losses call for further investigation.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Fertility Care for Women and Couples
              </h2>

              <p className="mb-4 text-gray-700">
                Consider a fertility assessment after twelve months of trying, or after six months if you are over 35, with earlier review for irregular periods or known reproductive problems.
              </p>

              <p className="mb-4 text-gray-700">
                Tests may examine ovulation, ovarian reserve, the uterus and fallopian tubes, while the male partner should also have a suitable semen assessment.
              </p>

              <p className="mb-4 text-gray-700">
                Treatment can range from ovulation support and IUI to IVF or ICSI, according to the reason for difficulty and the couple’s circumstances.
              </p>

              <p className="text-gray-700">
                Ask about likely benefits, risks, costs and realistic chances, remembering that no fertility treatment can promise a baby to every couple.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Laparoscopic and Hysteroscopic Treatment
              </h2>

              <p className="mb-4 text-gray-700">
                Laparoscopy uses small abdominal cuts and may be considered for selected ovarian cysts, fibroids, endometriosis or hysterectomy.
              </p>

              <p className="mb-4 text-gray-700">
                Hysteroscopy looks inside the uterus through the cervix and can help investigate abnormal bleeding or remove certain polyps.
              </p>

              <p className="mb-4 text-gray-700">
                Recovery varies with the operation, so ask when you can work, travel, exercise and resume intimacy.
              </p>

              <p className="text-gray-700">
                Before consenting, discuss non-surgical choices, expected results, possible complications and whether an open operation might become necessary.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Care for Teenagers and Women in Menopause
              </h2>

              <p className="mb-4 text-gray-700">
                Teenagers can receive age-appropriate guidance about irregular periods, cramps and menstrual hygiene, with a trusted adult present for support when desired.
              </p>

              <p className="mb-4 text-gray-700">
                Women approaching menopause may seek help for hot flushes, disturbed sleep, mood changes or vaginal dryness.
              </p>

              <p className="text-gray-700">
                Bleeding after menopause should always be investigated promptly, even when it appears only as a small spot.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Simple Ways to Prepare for Your Appointment
              </h2>

              <p className="mb-4 text-gray-700">
                Note the first date of your last period, usual cycle length, major symptoms and any medicines or supplements you currently take.
              </p>

              <p className="mb-4 text-gray-700">
                Carry previous prescriptions, blood reports, ultrasound images and discharge summaries so earlier findings can be compared.
              </p>

              <p className="text-gray-700">
                Wear comfortable clothing and list your three most important questions, especially if you tend to feel nervous during appointments.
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
                Book Your Consultation
              </h2>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Gynaec is located at A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh 244001.
              </p>

              <p className="text-gray-700">
                Call +91 90797 65578 or send a WhatsApp message to +91 89796 70705 to request an appointment.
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