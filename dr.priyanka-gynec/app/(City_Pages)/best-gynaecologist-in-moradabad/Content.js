// components/BestGynaecologistInMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function BestGynaecologistInMoradabad() {
  const faqs = [
    {
      q: "Who is the best gynaecologist in Moradabad?",
      a: "Dr. Priyanka Pachauri is an obstetrician, gynaecologist, and infertility specialist providing women’s healthcare, fertility services, pregnancy care, and advanced laparoscopic treatment in Moradabad.",
    },
    {
      q: "When should I consult a gynaecologist?",
      a: "Consult a gynaecologist for irregular periods, pelvic pain, fertility concerns, pregnancy care, unusual vaginal discharge, or other reproductive health problems.",
    },
    {
      q: "Does Dr. Priyanka Pachauri provide pregnancy care?",
      a: "Yes. Pregnancy-related consultation, antenatal monitoring, pregnancy screening, and birthing care are among the clinic’s services.",
    },
    {
      q: "Is IVF treatment available in Moradabad?",
      a: "Fertility consultation and IVF-related treatment services are listed on the clinic’s website. Contact the clinic to discuss treatment suitability and arrangements.",
    },
    {
      q: "Can ovarian cysts be treated without surgery?",
      a: "Many ovarian cysts can be monitored and may resolve naturally. Treatment depends on the cyst’s type, size, symptoms, and clinical findings.",
    },
    {
      q: "Is laparoscopic surgery better than open surgery?",
      a: "For suitable patients, laparoscopy may offer smaller incisions and faster recovery. The best approach depends on the diagnosis, procedure, and individual medical circumstances.",
    },
    {
      q: "Where is Dr. Priyanka Pachauri’s clinic located?",
      a: "Shree Advanced Urogynae Clinic is located at A2, Near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh – 244001.",
    },
    {
      q: "How can I book a gynaecologist appointment in Moradabad?",
      a: "Call +91 90797 65578 or WhatsApp +91 89796 70705 to contact the clinic and inquire about appointments.",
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
                Best Gynaecologist in Moradabad – Dr. Priyanka Pachauri for Comprehensive Women’s Healthcare
              </h1>

              <p className="mb-4 text-gray-700">
                Every woman deserves expert medical care, emotional support, and a comfortable environment where she can discuss her health concerns without hesitation. Whether you are experiencing menstrual problems, planning a pregnancy, seeking fertility treatment, or looking for advanced gynaecological care, choosing the right specialist is an important step towards better health.
              </p>

              <p className="mb-4 text-gray-700">
                If you are searching for the best gynaecologist in Moradabad, Dr. Priyanka Pachauri offers personalized women’s healthcare, fertility guidance, pregnancy management, and advanced laparoscopic treatment at Shree Advanced Urogynae Clinic, Gandhi Nagar, Moradabad.
              </p>

              <p className="text-gray-700">
                With a patient-focused approach, specialized medical training, and experience in obstetrics, gynaecology, fertility care, and minimally invasive surgery, Dr. Priyanka Pachauri aims to make every woman’s healthcare journey more comfortable, informed, and supportive.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Choose Dr. Priyanka Pachauri as Your Gynaecologist in Moradabad?
              </h2>

              <p className="mb-4 text-gray-700">
                Finding an experienced gynaecologist is essential for managing reproductive health, pregnancy-related concerns, and conditions affecting the female reproductive system. A good consultation should involve understanding your symptoms, discussing available treatment options, and providing guidance according to your individual needs.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri focuses on:
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Personalized Women’s Healthcare:</strong> Medical consultation and treatment recommendations based on individual symptoms, health history, reproductive goals, and medical requirements.
                </li>
                <li>
                  <strong>Specialized Medical Qualifications:</strong> MBBS from Gajra Raja Medical College, Gwalior, and MS in Obstetrics and Gynaecology from Sardar Patel Medical College, Bikaner.
                </li>
                <li>
                  <strong>Advanced Surgical Training:</strong> Fellowship training in minimal access surgery, laparoscopic surgery, and infertility care.
                </li>
                <li>
                  <strong>Comprehensive Treatment Services:</strong> Gynaecological consultation, fertility evaluation, pregnancy care, childbirth support, and minimally invasive surgical procedures.
                </li>
                <li>
                  <strong>Patient-Centered Communication:</strong> Clear explanations, supportive discussions, and guidance to help women make informed healthcare decisions.
                </li>
                <li>
                  <strong>Continuity of Care:</strong> Consultation, treatment planning, and follow-up support according to the patient’s medical needs.
                </li>
              </ul>

              <p className="text-gray-700">
                The goal is to provide reliable women’s healthcare in Moradabad while respecting every patient’s comfort, privacy, and individual choices.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Comprehensive Gynaecological Care for Women’s Health
              </h2>

              <p className="mb-4 text-gray-700">
                Women’s health needs change throughout life, from adolescence and reproductive years to pregnancy, childbirth, and menopause. Regular consultation with a qualified gynaecologist can help identify health concerns early and provide appropriate treatment.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Common Gynaecological Problems
              </h3>

              <p className="mb-4 text-gray-700">
                A gynaecologist can evaluate and manage several conditions affecting women’s reproductive health.
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Irregular Periods:</strong> Menstrual cycles that occur too frequently, too rarely, or unpredictably may require hormonal assessment and medical evaluation.
                </li>
                <li>
                  <strong>Heavy Menstrual Bleeding:</strong> Excessive bleeding can sometimes be associated with fibroids, hormonal changes, or other reproductive health conditions.
                </li>
                <li>
                  <strong>Painful Periods:</strong> Severe menstrual cramps or persistent pelvic pain should be evaluated rather than ignored.
                </li>
                <li>
                  <strong>Polycystic Ovary Syndrome (PCOS):</strong> A hormonal condition that may cause irregular periods, acne, excess hair growth, or difficulties with ovulation.
                </li>
                <li>
                  <strong>Vaginal Infections:</strong> Symptoms such as itching, unusual discharge, irritation, or discomfort may need examination and appropriate treatment.
                </li>
                <li>
                  <strong>Menopausal Symptoms:</strong> Hot flashes, sleep disturbances, vaginal dryness, and changes in menstrual patterns may benefit from medical guidance.
                </li>
                <li>
                  <strong>Pelvic Pain:</strong> Persistent discomfort in the lower abdomen or pelvis may have several possible causes and requires proper assessment.
                </li>
              </ul>

              <p className="text-gray-700">
                If you are experiencing any unusual symptoms, consulting a gynaecologist in Moradabad can help you understand their possible causes and available treatment options.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Pregnancy Care and Antenatal Services in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Pregnancy is an important journey that requires regular medical monitoring, nutritional guidance, and support for both maternal and fetal health. Early consultation and scheduled antenatal appointments help your doctor assess pregnancy progress and identify concerns that may need additional attention.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri provides pregnancy-related consultation and antenatal care designed around the needs of each expectant mother.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Important Pregnancy Care Services
              </h3>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Early Pregnancy Consultation:</strong> Confirmation of pregnancy, assessment of medical history, and guidance regarding initial investigations and care.
                </li>
                <li>
                  <strong>Regular Antenatal Check-ups:</strong> Monitoring maternal health, blood pressure, weight, symptoms, and pregnancy progress.
                </li>
                <li>
                  <strong>Pregnancy Screening:</strong> Recommended blood tests, screening procedures, and diagnostic investigations according to pregnancy stage and medical history.
                </li>
                <li>
                  <strong>Ultrasound Monitoring:</strong> Appropriate ultrasound scans to assess fetal growth, development, and wellbeing when medically indicated.
                </li>
                <li>
                  <strong>Nutritional Guidance:</strong> Advice regarding a balanced diet, supplements, physical activity, and healthy pregnancy habits.
                </li>
                <li>
                  <strong>Birth Planning:</strong> Discussion of delivery options, labor preparation, pain relief, and hospital care based on clinical assessment.
                </li>
                <li>
                  <strong>Postpartum Guidance:</strong> Support with maternal recovery, breastfeeding concerns, and follow-up after childbirth.
                </li>
              </ul>

              <p className="text-gray-700">
                Regular antenatal care can help identify complications early and support timely medical decisions throughout pregnancy.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                High-Risk Pregnancy Management
              </h2>

              <p className="mb-4 text-gray-700">
                Some pregnancies require additional monitoring because of existing medical conditions or complications that develop during pregnancy. High-risk pregnancy care involves identifying potential concerns, arranging suitable investigations, and planning treatment and delivery according to maternal and fetal health.
              </p>

              <p className="mb-4 text-gray-700">
                A specialist may recommend closer monitoring for conditions such as:
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Gestational Diabetes:</strong> Elevated blood sugar during pregnancy that requires monitoring, dietary guidance, and treatment when necessary.
                </li>
                <li>
                  <strong>High Blood Pressure and Preeclampsia:</strong> Pregnancy-related blood pressure problems that can affect maternal and fetal wellbeing.
                </li>
                <li>
                  <strong>Fetal Growth Restriction:</strong> A condition in which the baby may not be growing as expected and requires medical assessment.
                </li>
                <li>
                  <strong>Multiple Pregnancy:</strong> Twin or multiple pregnancies may need additional check-ups and monitoring.
                </li>
                <li>
                  <strong>Previous Pregnancy Complications:</strong> A history of certain complications may influence the care plan for a subsequent pregnancy.
                </li>
                <li>
                  <strong>Pregnancy with Existing Medical Conditions:</strong> Diabetes, thyroid disorders, or other health concerns may require coordinated medical management.
                </li>
              </ul>

              <p className="text-gray-700">
                If you have a high-risk pregnancy, regular specialist consultation and following the recommended monitoring schedule are important for making informed decisions.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Normal Delivery and Childbirth Care
              </h2>

              <p className="mb-4 text-gray-700">
                Many women hope to experience a normal vaginal delivery, while others may require or choose alternative delivery options depending on their medical circumstances. The safest delivery method depends on the health of the mother, the baby’s condition, and the progress of labor.
              </p>

              <p className="mb-4 text-gray-700">
                Pregnancy and birthing care may include:
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Birth Preparation:</strong> Guidance about labor signs, breathing, physical preparation, and when to reach the hospital.
                </li>
                <li>
                  <strong>Labor Monitoring:</strong> Assessment of labor progress and maternal and fetal wellbeing.
                </li>
                <li>
                  <strong>Pain Relief Options:</strong> Discussion of available pain management approaches, including epidural analgesia when appropriate.
                </li>
                <li>
                  <strong>Delivery Planning:</strong> Personalized planning based on pregnancy history, examination findings, and medical requirements.
                </li>
                <li>
                  <strong>Emergency Preparedness:</strong> Appropriate medical intervention when complications develop during labor.
                </li>
                <li>
                  <strong>Post-Delivery Support:</strong> Monitoring maternal recovery and providing guidance regarding newborn care and breastfeeding.
                </li>
              </ul>

              <p className="text-gray-700">
                Normal delivery may be encouraged when medically appropriate, but the priority is always the safety and wellbeing of the mother and baby.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Fertility Treatment and IVF Specialist in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Difficulty conceiving can be emotionally challenging for couples. Fertility problems may involve ovulation, hormonal conditions, reproductive organs, sperm health, or a combination of factors affecting either partner.
              </p>

              <p className="mb-4 text-gray-700">
                Consulting a fertility specialist can help identify possible causes and develop an individualized treatment plan.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Fertility and Infertility Services
              </h3>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Fertility Evaluation:</strong> Assessment of reproductive history, menstrual patterns, and medical factors affecting conception.
                </li>
                <li>
                  <strong>Hormonal Investigations:</strong> Testing to evaluate ovulation, ovarian function, and other relevant hormonal concerns.
                </li>
                <li>
                  <strong>Ovulation Induction:</strong> Medication-based treatment to support ovulation when medically indicated.
                </li>
                <li>
                  <strong>Intrauterine Insemination (IUI):</strong> A fertility procedure that places prepared sperm inside the uterus under suitable clinical circumstances.
                </li>
                <li>
                  <strong>In Vitro Fertilization (IVF):</strong> A treatment in which eggs and sperm are combined in a laboratory and an embryo is transferred into the uterus.
                </li>
                <li>
                  <strong>Intracytoplasmic Sperm Injection (ICSI):</strong> A specialized IVF technique in which an individual sperm is injected into an egg when indicated.
                </li>
                <li>
                  <strong>Male Fertility Assessment:</strong> Investigation of sperm-related factors and referral or additional evaluation when needed.
                </li>
                <li>
                  <strong>Personalized Fertility Planning:</strong> Treatment recommendations based on age, diagnosis, fertility history, and clinical findings.
                </li>
              </ul>

              <p className="text-gray-700">
                Not every couple needs IVF. The most appropriate treatment depends on the cause of infertility, the results of investigations, and the specialist’s assessment.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Advanced 3D Laparoscopic Surgery in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Laparoscopic surgery is a minimally invasive surgical technique that uses small incisions and a camera to help the surgeon view and operate inside the abdomen or pelvis.
              </p>

              <p className="mb-4 text-gray-700">
                For suitable patients, laparoscopic procedures may offer smaller incisions, reduced postoperative discomfort, and faster recovery compared with some traditional open surgical approaches. However, the benefits and risks depend on the procedure and individual medical circumstances.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Laparoscopic Gynaecological Procedures
              </h3>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Laparoscopic Ovarian Cystectomy:</strong> Removal of an ovarian cyst while preserving healthy ovarian tissue when possible and appropriate.
                </li>
                <li>
                  <strong>Laparoscopic Myomectomy:</strong> Removal of uterine fibroids while retaining the uterus, which may be considered for women who wish to preserve reproductive potential.
                </li>
                <li>
                  <strong>Laparoscopic Hysterectomy:</strong> Minimally invasive removal of the uterus for selected medical conditions when surgery is indicated.
                </li>
                <li>
                  <strong>Endometriosis Surgery:</strong> Treatment of endometriotic lesions and pelvic adhesions in suitable patients to address symptoms and other clinical concerns.
                </li>
                <li>
                  <strong>Laparoscopic Sacrocolpopexy:</strong> Surgical repair for selected cases of pelvic organ prolapse.
                </li>
                <li>
                  <strong>Laparoscopic Sterilization:</strong> A permanent contraception procedure for women who have completed their family and have made an informed decision.
                </li>
              </ul>

              <p className="text-gray-700">
                Every surgical procedure requires proper consultation, investigation, and discussion of alternatives, risks, expected recovery, and future reproductive implications.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Ovarian Cysts, Uterine Fibroids, and Endometriosis Treatment
              </h2>

              <p className="mb-4 text-gray-700">
                Several gynaecological conditions may cause pelvic pain, irregular bleeding, discomfort, or fertility-related concerns.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Ovarian Cyst Treatment
              </h3>

              <p className="mb-4 text-gray-700">
                Ovarian cysts are fluid-filled or tissue-containing structures that develop in or around the ovaries. Many cysts are benign and may resolve without surgery.
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Evaluation may include symptoms, pelvic examination, and ultrasound.</li>
                <li>Treatment depends on cyst size, appearance, symptoms, and other clinical factors.</li>
                <li>Observation and repeat imaging may be recommended for suitable cysts.</li>
                <li>Surgery may be considered for persistent, symptomatic, or concerning cysts.</li>
                <li>Fertility preservation may be an important consideration during treatment.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Uterine Fibroid Treatment
              </h3>

              <p className="mb-4 text-gray-700">
                Fibroids are non-cancerous growths that develop in the uterus and may cause heavy bleeding, pelvic pressure, or reproductive concerns.
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Assessment helps determine the location, size, and number of fibroids.</li>
                <li>Treatment options may include observation, medication, or surgery.</li>
                <li>Myomectomy may be considered when uterine preservation is important.</li>
                <li>The treatment plan depends on symptoms, reproductive goals, and medical findings.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Endometriosis Treatment
              </h3>

              <p className="mb-4 text-gray-700">
                Endometriosis occurs when tissue similar to the lining of the uterus grows outside the uterus and may cause painful periods, pelvic discomfort, or fertility problems.
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Persistent painful periods and pelvic pain deserve proper evaluation.</li>
                <li>Medical treatment may help manage symptoms in suitable patients.</li>
                <li>Laparoscopic surgery may be considered for selected cases.</li>
                <li>Treatment decisions should consider symptom severity, fertility goals, and the possibility of recurrence.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Hysteroscopy and Advanced Uterine Procedures
              </h2>

              <p className="mb-4 text-gray-700">
                Hysteroscopy is a procedure that allows a specialist to examine the inside of the uterus using a thin instrument with a camera.
              </p>

              <p className="mb-4 text-gray-700">
                It may be recommended for evaluating certain uterine conditions or fertility-related concerns.
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Diagnostic Hysteroscopy:</strong> Examination of the uterine cavity to identify polyps, adhesions, septums, or other abnormalities.
                </li>
                <li>
                  <strong>Hysteroscopic Polypectomy:</strong> Removal of selected uterine polyps through the hysteroscope without a traditional abdominal incision.
                </li>
                <li>
                  <strong>Evaluation of Abnormal Bleeding:</strong> Investigation of certain causes of irregular or heavy menstrual bleeding.
                </li>
                <li>
                  <strong>Fertility Assessment:</strong> Examination of uterine cavity abnormalities that may affect reproductive health.
                </li>
              </ul>

              <p className="text-gray-700">
                The need for hysteroscopy depends on the patient’s symptoms and diagnostic findings.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Visit a Gynaecologist?
              </h2>

              <p className="mb-4 text-gray-700">
                You should consider booking an appointment if you experience:
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Persistent irregular or unusually heavy periods.</li>
                <li>Severe menstrual pain affecting everyday activities.</li>
                <li>Unusual vaginal discharge, itching, or irritation.</li>
                <li>Recurrent pelvic pain or discomfort.</li>
                <li>Difficulty conceiving despite regular attempts.</li>
                <li>Pregnancy-related symptoms or concerns.</li>
                <li>Menopausal symptoms affecting your quality of life.</li>
                <li>Follow-up needs after gynaecological surgery or childbirth.</li>
              </ul>

              <p className="text-gray-700">
                Seek urgent medical care for severe abdominal pain, heavy bleeding, fainting, or pregnancy-related symptoms that may indicate an emergency.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book an Appointment with the Best Gynaecologist in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Your health deserves attention, understanding, and professional care. Whether you need routine gynaecological consultation, pregnancy monitoring, fertility evaluation, or advanced surgical treatment, choosing a qualified specialist can help you take the next step with confidence.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri provides comprehensive women’s healthcare at Shree Advanced Urogynae Clinic, Gandhi Nagar, Moradabad, with a focus on personalized treatment, compassionate communication, and appropriate medical guidance.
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
                        Shree Advanced Urogynae Clinic
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Appointment Helpline</p>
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
                        A2, Near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh – 244001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Consultation Hours</p>
                      <p>
                        Monday to Friday, 9 AM–1 PM and 4 PM–7 PM; Saturday, 9 AM–2 PM; Sunday by appointment.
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
                Book Your Consultation
              </h2>

              <p className="mb-4 text-gray-700">
                Contact the clinic to schedule a consultation and discuss your healthcare needs.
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