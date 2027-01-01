// components/LadyDoctorInMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function LadyDoctorInMoradabad() {
  const faqs = [
    {
      q: "Who is a good lady doctor in Moradabad for women’s health?",
      a: "Dr. Priyanka Pachauri is a Consultant Obstetrician, Gynaecologist, and Infertility Specialist offering women’s healthcare in Moradabad.",
    },
    {
      q: "Can I consult a lady doctor for irregular periods?",
      a: "Yes. A gynaecologist can assess irregular periods, hormonal concerns, PCOS, and other possible causes of menstrual changes.",
    },
    {
      q: "Does Dr. Priyanka Pachauri provide pregnancy care?",
      a: "Yes. Pregnancy consultation, antenatal care, high-risk pregnancy monitoring, and birthing guidance are among her services.",
    },
    {
      q: "Is IVF treatment available in Moradabad?",
      a: "The clinic lists fertility evaluation, IUI, IVF, ICSI, and related fertility services. Contact the clinic to discuss your treatment requirements.",
    },
    {
      q: "Can ovarian cysts be treated without surgery?",
      a: "Many ovarian cysts can be monitored without surgery. Treatment depends on cyst type, symptoms, size, and medical findings.",
    },
    {
      q: "Is laparoscopic surgery suitable for every patient?",
      a: "No. Laparoscopy is suitable for selected conditions. A specialist evaluates the diagnosis, medical history, and surgical requirements before recommending an approach.",
    },
    {
      q: "Where is Dr. Priyanka Pachauri’s clinic located?",
      a: "Shree Advanced Urogynae Clinic is located at A2, Near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh – 244001.",
    },
    {
      q: "How can I book an appointment?",
      a: "Call +91 90797 65578 or WhatsApp +91 89796 70705 to contact the clinic.",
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
                Lady Doctor in Moradabad – Dr. Priyanka Pachauri for Complete Women’s Healthcare
              </h1>

              <p className="mb-4 text-gray-700">
                Finding a trusted lady doctor in Moradabad is an important step for women who want professional medical guidance, comfortable consultations, and personalized healthcare. From menstrual health and hormonal concerns to pregnancy, fertility, childbirth, and advanced gynaecological treatments, every woman deserves medical care that understands her individual needs.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri is a Consultant Obstetrician, Gynaecologist, and Infertility Specialist associated with Shree Advanced Urogynae Clinic in Moradabad and Ujala Cygnus BrightStar Hospital. She provides comprehensive women’s healthcare with a focus on medical expertise, modern technology, patient comfort, and compassionate support.
              </p>

              <p className="text-gray-700">
                Whether you are searching for a female doctor for routine consultation, a pregnancy specialist, an infertility doctor, or an experienced gynaecologist for surgical treatment, professional guidance can help you make informed decisions about your health.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Choose a Lady Doctor in Moradabad for Women’s Health?
              </h2>

              <p className="mb-4 text-gray-700">
                Many women prefer consulting a female doctor for reproductive health concerns, menstrual problems, pregnancy-related issues, and intimate medical conditions. A comfortable consultation environment can make it easier to discuss symptoms and seek timely treatment.
              </p>

              <p className="mb-4 text-gray-700">
                Choosing a qualified lady doctor may offer several advantages:
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Comfortable Medical Discussions:</strong> Women can discuss sensitive health concerns, menstrual symptoms, reproductive issues, and pregnancy-related changes in a supportive environment.
                </li>
                <li>
                  <strong>Personalized Treatment Planning:</strong> Medical recommendations are based on individual symptoms, examination findings, medical history, and reproductive goals.
                </li>
                <li>
                  <strong>Comprehensive Healthcare:</strong> A specialist can provide guidance for routine gynaecological concerns, fertility evaluation, pregnancy care, and surgical conditions.
                </li>
                <li>
                  <strong>Clear Medical Guidance:</strong> Understanding the diagnosis, treatment choices, possible risks, and follow-up requirements helps patients make informed decisions.
                </li>
                <li>
                  <strong>Continuity of Care:</strong> Regular consultations and follow-up support can help monitor ongoing conditions and changing healthcare needs.
                </li>
                <li>
                  <strong>Modern Treatment Options:</strong> Appropriate diagnostic procedures and minimally invasive surgical techniques may be considered according to the patient’s condition.
                </li>
              </ul>

              <p className="text-gray-700">
                The right doctor should not only provide treatment but also help women feel informed, respected, and supported throughout their healthcare journey.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Meet Dr. Priyanka Pachauri – Lady Doctor and Women’s Health Specialist
              </h2>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri is a Consultant Obstetrician, Gynaecologist, and Infertility Specialist who provides specialized women’s healthcare in Moradabad.
              </p>

              <p className="mb-4 text-gray-700">
                Her qualifications and professional training include:
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>MBBS:</strong> Gajra Raja Medical College, Gwalior, completed in 2012.
                </li>
                <li>
                  <strong>MS in Obstetrics and Gynaecology:</strong> Sardar Patel Medical College, Bikaner, completed in 2016.
                </li>
                <li>
                  <strong>Fellowship in Minimal Access Surgery (FMAS):</strong> Specialized training in minimally invasive surgical care.
                </li>
                <li>
                  <strong>Fellowship in Laparoscopic Surgery:</strong> Advanced training in surgical techniques used for selected gynaecological conditions.
                </li>
                <li>
                  <strong>Advanced Fellowship in Infertility:</strong> Specialized training in fertility evaluation and reproductive medicine.
                </li>
              </ul>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri co-leads Shree Advanced Urogynae Clinic and serves as a consultant gynaecologist at Ujala Cygnus BrightStar Hospital.
              </p>

              <p className="text-gray-700">
                Her healthcare philosophy focuses on listening to patients, understanding their concerns, providing individualized recommendations, and supporting women through different stages of life.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Women’s Healthcare and Gynaecology Consultation
              </h2>

              <p className="mb-4 text-gray-700">
                Women’s reproductive health can change with age, lifestyle, hormonal balance, pregnancy, and underlying medical conditions. Regular consultation with a gynaecologist helps women understand their symptoms and identify appropriate treatment options.
              </p>

              <p className="mb-4 text-gray-700">
                A lady doctor in Moradabad can help evaluate and manage common women’s health concerns.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Common Gynaecological Problems
              </h3>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Irregular Menstrual Periods:</strong> Periods that occur unpredictably, are frequently missed, or have unusual duration may require hormonal evaluation.
                </li>
                <li>
                  <strong>Heavy Menstrual Bleeding:</strong> Excessive bleeding can sometimes be associated with fibroids, hormonal disorders, or other uterine conditions.
                </li>
                <li>
                  <strong>Painful Periods:</strong> Severe cramps, persistent menstrual pain, or discomfort affecting daily activities should be medically assessed.
                </li>
                <li>
                  <strong>PCOS and Hormonal Imbalance:</strong> Polycystic Ovary Syndrome may cause irregular cycles, acne, excess hair growth, or difficulty with ovulation.
                </li>
                <li>
                  <strong>Vaginal Infections:</strong> Itching, irritation, unusual discharge, or discomfort may require examination and appropriate treatment.
                </li>
                <li>
                  <strong>Pelvic Pain:</strong> Persistent pain in the lower abdomen or pelvis may have several causes and should not be ignored.
                </li>
                <li>
                  <strong>Menopause-Related Concerns:</strong> Hot flashes, sleep changes, vaginal dryness, and other menopausal symptoms may benefit from medical guidance.
                </li>
              </ul>

              <p className="text-gray-700">
                Early assessment can help identify the cause of symptoms and support appropriate treatment rather than relying on self-medication.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Pregnancy Doctor and Maternity Care in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Pregnancy is a major life experience that requires regular medical monitoring, nutritional guidance, and emotional support. A qualified pregnancy doctor helps monitor maternal health and fetal development while identifying potential complications.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri provides pregnancy consultation and antenatal services designed around the needs of expectant mothers.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Pregnancy and Antenatal Services
              </h3>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Early Pregnancy Consultation:</strong> Assessment of pregnancy, medical history, symptoms, and recommended initial investigations.
                </li>
                <li>
                  <strong>Regular Antenatal Check-ups:</strong> Monitoring blood pressure, maternal health, pregnancy progress, and fetal development.
                </li>
                <li>
                  <strong>Pregnancy Screening:</strong> Appropriate blood tests and screening procedures based on pregnancy stage and individual risk factors.
                </li>
                <li>
                  <strong>Ultrasound Monitoring:</strong> Recommended NT scans, anomaly scans, growth scans, and fetal Doppler assessments when clinically indicated.
                </li>
                <li>
                  <strong>Nutritional Counselling:</strong> Guidance about balanced nutrition, supplements, hydration, and physical activity during pregnancy.
                </li>
                <li>
                  <strong>Birth Planning:</strong> Discussion of normal vaginal delivery, pain relief options, and alternative delivery methods according to clinical needs.
                </li>
                <li>
                  <strong>Postnatal Support:</strong> Guidance regarding maternal recovery, breastfeeding, and follow-up after childbirth.
                </li>
              </ul>

              <p className="text-gray-700">
                Regular antenatal visits are important for monitoring pregnancy and making timely decisions when additional care is needed.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                High-Risk Pregnancy Care
              </h2>

              <p className="mb-4 text-gray-700">
                Some pregnancies need additional monitoring because of existing medical conditions or complications that develop during pregnancy. High-risk pregnancy management involves appropriate investigations, regular assessment, and individualized medical planning.
              </p>

              <p className="mb-4 text-gray-700">
                A specialist may provide additional care for:
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Gestational Diabetes:</strong> Pregnancy-related high blood sugar requiring monitoring, nutritional guidance, and treatment when necessary.
                </li>
                <li>
                  <strong>Pregnancy Hypertension:</strong> High blood pressure during pregnancy that may require closer observation and medical management.
                </li>
                <li>
                  <strong>Preeclampsia:</strong> A serious pregnancy complication involving high blood pressure and possible organ-related problems that needs prompt medical assessment.
                </li>
                <li>
                  <strong>Fetal Growth Restriction:</strong> Monitoring when a baby is growing more slowly than expected.
                </li>
                <li>
                  <strong>Multiple Pregnancy:</strong> Additional monitoring for twins or other multiple pregnancies.
                </li>
                <li>
                  <strong>Existing Medical Conditions:</strong> Pregnancy care for women with diabetes, thyroid disorders, or other health concerns.
                </li>
              </ul>

              <p className="text-gray-700">
                A personalized monitoring plan helps identify potential complications and supports decisions regarding pregnancy management and delivery.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Fertility Doctor and IVF Treatment in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Difficulty conceiving can be physically and emotionally challenging for couples. Fertility problems may arise from ovulation disorders, hormonal conditions, reproductive organ abnormalities, sperm-related factors, or a combination of causes.
              </p>

              <p className="mb-4 text-gray-700">
                A fertility specialist helps evaluate these factors and recommends suitable treatment based on medical findings.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Fertility and Reproductive Services
              </h3>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Fertility Evaluation:</strong> Assessment of reproductive history, menstrual cycles, and factors affecting conception.
                </li>
                <li>
                  <strong>Hormonal Testing:</strong> Investigations to evaluate ovarian function, ovulation, and relevant hormone levels.
                </li>
                <li>
                  <strong>Ovulation Induction:</strong> Medical treatment to support ovulation in suitable patients.
                </li>
                <li>
                  <strong>IUI Treatment:</strong> Intrauterine insemination may be considered for selected fertility conditions.
                </li>
                <li>
                  <strong>IVF Treatment:</strong> In vitro fertilization involves laboratory fertilization of eggs and sperm followed by embryo transfer.
                </li>
                <li>
                  <strong>ICSI Treatment:</strong> A specialized IVF procedure involving injection of a single sperm into an egg when indicated.
                </li>
                <li>
                  <strong>Embryo Monitoring:</strong> Advanced embryology techniques and time-lapse monitoring may support embryo assessment.
                </li>
                <li>
                  <strong>Male Fertility Evaluation:</strong> Assessment of sperm-related factors as part of comprehensive couple care.
                </li>
              </ul>

              <p className="text-gray-700">
                The right fertility treatment depends on the patient’s age, diagnosis, reproductive history, and investigation results. IVF is not necessary for every couple experiencing difficulty conceiving.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Advanced Laparoscopic Gynaecological Surgery
              </h2>

              <p className="mb-4 text-gray-700">
                Laparoscopic surgery, also called keyhole surgery, is a minimally invasive technique that uses small incisions and a camera to perform selected surgical procedures.
              </p>

              <p className="mb-4 text-gray-700">
                For suitable patients, laparoscopic surgery may offer smaller scars, less postoperative discomfort, and faster recovery compared with some traditional open procedures. The actual benefits depend on the surgery and the patient’s health.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Gynaecological Surgical Services
              </h3>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Laparoscopic Ovarian Cystectomy:</strong> Removal of selected ovarian cysts while preserving healthy ovarian tissue when possible.
                </li>
                <li>
                  <strong>Laparoscopic Myomectomy:</strong> Removal of uterine fibroids while preserving the uterus in suitable patients.
                </li>
                <li>
                  <strong>Laparoscopic Hysterectomy:</strong> Minimally invasive removal of the uterus when surgery is medically indicated.
                </li>
                <li>
                  <strong>Endometriosis Surgery:</strong> Treatment of selected endometriotic lesions and pelvic adhesions.
                </li>
                <li>
                  <strong>Laparoscopic Sacrocolpopexy:</strong> Surgical correction of selected cases of pelvic organ prolapse.
                </li>
                <li>
                  <strong>Laparoscopic Sterilization:</strong> A permanent contraception procedure for women who have made an informed decision.
                </li>
              </ul>

              <p className="text-gray-700">
                Every surgical procedure requires proper assessment, discussion of alternatives, and an explanation of possible risks and recovery expectations.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Ovarian Cysts, Fibroids, and Endometriosis Treatment
              </h2>

              <p className="mb-4 text-gray-700">
                Certain reproductive conditions can cause pelvic pain, abnormal bleeding, fertility concerns, or discomfort affecting daily life.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Ovarian Cyst Treatment
              </h3>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Ovarian cysts may be detected during an ultrasound examination.</li>
                <li>Many cysts are benign and may resolve without surgery.</li>
                <li>Treatment depends on symptoms, cyst size, appearance, and clinical assessment.</li>
                <li>Surgery may be considered for persistent, symptomatic, or concerning cysts.</li>
                <li>Fertility preservation may be an important consideration for selected patients.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Uterine Fibroid Treatment
              </h3>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Fibroids are non-cancerous growths that develop in or around the uterus.</li>
                <li>They may cause heavy periods, pelvic pressure, cramps, or reproductive concerns.</li>
                <li>Treatment may include observation, medication, or surgical management.</li>
                <li>Myomectomy may be considered when preserving the uterus is important.</li>
                <li>The treatment plan depends on symptoms, fibroid location, and future pregnancy goals.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Endometriosis Care
              </h3>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Endometriosis may cause painful periods, persistent pelvic pain, or difficulties conceiving.</li>
                <li>Medical evaluation helps assess symptoms and possible underlying causes.</li>
                <li>Medication may be used to manage symptoms in suitable cases.</li>
                <li>Laparoscopic surgery may be considered for selected patients.</li>
                <li>Treatment planning should consider fertility goals, symptoms, and the possibility of recurrence.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Hysteroscopy and Uterine Health Treatment
              </h2>

              <p className="mb-4 text-gray-700">
                Hysteroscopy is a procedure used to examine the inside of the uterus through a thin instrument with a camera. It may be recommended for certain menstrual problems or fertility-related concerns.
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Diagnostic Hysteroscopy:</strong> Examination of the uterine cavity to identify abnormalities.
                </li>
                <li>
                  <strong>Uterine Polyp Removal:</strong> Selected polyps may be removed through hysteroscopic treatment.
                </li>
                <li>
                  <strong>Abnormal Bleeding Assessment:</strong> Investigation of certain causes of irregular or heavy menstrual bleeding.
                </li>
                <li>
                  <strong>Fertility Evaluation:</strong> Examination of uterine abnormalities that may affect reproductive health.
                </li>
                <li>
                  <strong>Treatment Planning:</strong> Recommendations based on symptoms, examination findings, and medical requirements.
                </li>
              </ul>

              <p className="text-gray-700">
                The need for hysteroscopy depends on individual symptoms and diagnostic results.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Consult a Lady Doctor in Moradabad?
              </h2>

              <p className="mb-4 text-gray-700">
                Consider booking an appointment if you experience:
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Persistent irregular or unusually heavy periods.</li>
                <li>Severe menstrual cramps or pelvic pain.</li>
                <li>Unusual vaginal discharge, itching, or irritation.</li>
                <li>Difficulty conceiving after regular attempts.</li>
                <li>Pregnancy-related concerns or a need for antenatal care.</li>
                <li>Menopausal symptoms affecting daily life.</li>
                <li>Follow-up needs after childbirth or gynaecological surgery.</li>
                <li>Questions about reproductive health, contraception, or future pregnancy planning.</li>
              </ul>

              <p className="text-gray-700">
                Seek urgent medical attention for severe abdominal pain, heavy bleeding, fainting, or pregnancy-related symptoms that may indicate an emergency.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book an Appointment with a Lady Doctor in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Your health deserves professional attention, personalized guidance, and compassionate care. Whether you need routine gynaecological consultation, pregnancy monitoring, fertility evaluation, or advanced surgical treatment, choosing a qualified specialist can help you take the next step confidently.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri provides comprehensive women’s healthcare at Shree Advanced Urogynae Clinic, Gandhi Nagar, Moradabad, with a focus on medical expertise, modern treatment options, and patient-centered care.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Clinic Contact Information
              </h2>

              <div className="rounded-2xl bg-[#F8F4EA] p-8 text-black">
                <div className="mb-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <Award className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Doctor</p>
                      <p>Dr. Priyanka Pachauri</p>
                      <p className="text-sm text-gray-600">
                        Obstetrics, Gynaecology, Infertility, and Advanced Laparoscopic Surgery
                      </p>
                      <p className="text-sm text-gray-600">
                        Shree Advanced Urogynae Clinic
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
                Contact the clinic to inquire about appointments, consultation services, and treatment options.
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