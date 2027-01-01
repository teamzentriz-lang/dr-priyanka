// components/IVFCentreInMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function IVFCentreInMoradabad() {
  const faqs = [
    {
      q: "Who should visit an IVF centre?",
      a: "Couples who have not conceived despite trying, or who have been advised IVF for tubal, male-factor or other causes.",
    },
    {
      q: "Is IVF the first treatment?",
      a: "Not always. Many couples first try medicines or IUI, depending on their tests.",
    },
    {
      q: "What is the difference between IUI and IVF?",
      a: "IUI places sperm in the uterus. IVF fertilises eggs in the laboratory before embryo transfer.",
    },
    {
      q: "Is the IVF procedure painful?",
      a: "Injections and scans cause mild discomfort. Egg retrieval is done under anaesthesia.",
    },
    {
      q: "Do you evaluate male infertility?",
      a: "Yes, including semen analysis and DNA fragmentation testing where appropriate.",
    },
    {
      q: "Can PCOS or endometriosis be treated before IVF?",
      a: "Yes. Medicines or surgery may improve your chances, sometimes without IVF.",
    },
    {
      q: "Will I be told the cost and success chances upfront?",
      a: "Yes. You receive a clear explanation of the plan, costs and realistic chances.",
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
                IVF Centre in Moradabad – Personalised Fertility Care by Dr. Priyanka Pachauri
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Your Journey to Parenthood Starts with the Right Guidance
              </h2>

              <p className="mb-4 text-gray-700">
                Struggling to conceive can feel lonely, stressful and confusing. You are not alone, and in many cases there are clear, treatable reasons behind the delay.
              </p>

              <p className="mb-4 text-gray-700">
                At Dr. Priyanka Gynaec, we offer complete fertility care for couples searching for a trustworthy IVF centre in Moradabad, from the first evaluation to IUI, IVF and ICSI.
              </p>

              <p className="mb-4 text-gray-700">
                Treatment is led by Dr. Priyanka Pachauri, an Obstetrician, Gynaecologist and Infertility Specialist with an Advanced Fellowship in Infertility and advanced laparoscopic training.
              </p>

              <p className="mb-4 text-gray-700">
                Our approach is Her Health First: we listen before we advise, personalise before we prescribe and explain every step in simple language.
              </p>

              <p className="text-gray-700">
                You will never be pushed towards a treatment you do not need. The goal is to find the safest, simplest and most effective path for you and your partner.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Meet Your Fertility Specialist – Dr. Priyanka Pachauri
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Education: MBBS from Gajra Raja Medical College, Gwalior (2012) and MS in Obstetrics & Gynaecology from Sardar Patel Medical College, Bikaner (2016).</li>
                <li>Advanced training: Fellowship in Minimal Access Surgery (FMAS), Fellowship in Laparoscopic Surgery and Advanced Fellowship in Infertility.</li>
                <li>Current roles: Co-Founder and Consultant at Shree Advanced Urogynae Clinic, Moradabad, and Consultant Gynaecologist at Ujala Cygnus BrightStar Hospital, New Moradabad.</li>
                <li>Why it matters for fertility: Many fertility problems involve both medical and surgical factors such as fibroids, polyps, endometriosis or cysts. Having an infertility specialist who is also trained in laparoscopy and hysteroscopy means the whole picture can be assessed and treated by one doctor.</li>
                <li>Patients appreciate her calm, empathetic style, clear explanations and willingness to answer every question.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Understanding Infertility
              </h2>

              <p className="mb-4 text-gray-700">
                Infertility is usually defined as not conceiving after 12 months of regular, unprotected intercourse, or after 6 months if the woman is 35 or older.
              </p>

              <p className="mb-4 text-gray-700">
                The cause may lie with the woman, the man or both, and sometimes no single cause is found. This is why both partners should be evaluated.
              </p>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Common female factors:</strong> Ovulation problems such as PCOS, blocked or damaged fallopian tubes, endometriosis, fibroids, uterine polyps, thyroid or hormonal imbalance and reduced egg reserve with age.
                </li>
                <li>
                  <strong>Common male factors:</strong> Low sperm count, poor sperm movement or shape, DNA damage in sperm, hormonal issues, infections or lifestyle-related factors.
                </li>
                <li>
                  <strong>Unexplained infertility:</strong> In some couples, all basic tests appear normal. Treatment options such as IUI or IVF may still help.
                </li>
              </ul>

              <p className="text-gray-700">
                The earlier you seek advice, the more options you usually have.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Couples Choose Our IVF Centre in Moradabad
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Specialist-led care:</strong> Your plan is made and reviewed personally by an infertility specialist, not handed over to assistants.
                </li>
                <li>
                  <strong>One doctor from diagnosis to treatment:</strong> Evaluation, medicines, IUI, IVF and any needed surgery such as hysteroscopy or laparoscopy can be planned together.
                </li>
                <li>
                  <strong>Personalised treatment plans:</strong> Age, medical history, test results, previous treatments and your goals decide the path, not a fixed package.
                </li>
                <li>
                  <strong>Honest counselling:</strong> We explain your realistic chances, the steps involved and the alternatives, so you can decide calmly and confidently.
                </li>
                <li>
                  <strong>Step-by-step transparency:</strong> You will know what each test, medicine and procedure is for, and what to expect next.
                </li>
                <li>
                  <strong>Compassionate, private environment:</strong> Fertility is a sensitive subject. Consultations are confidential, respectful and free from judgement.
                </li>
                <li>
                  <strong>Continuity of care:</strong> Our team stays with you through every cycle and follow-up, and continues pregnancy care if you conceive.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Complete Fertility Evaluation
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                For Women
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Detailed history covering periods, previous pregnancies, medical conditions, medicines and lifestyle.</li>
                <li>Hormonal diagnostics to assess ovulation, thyroid function and egg reserve.</li>
                <li>Pelvic ultrasound, including follicle tracking, to study the uterus, ovaries and ovulation pattern.</li>
                <li>Assessment of the uterine cavity and tubes where needed, using hysteroscopy or other suitable tests.</li>
                <li>Screening for conditions such as PCOS, endometriosis, fibroids and polyps that can affect conception.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                For Men
              </h3>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Semen analysis to check sperm count, movement and shape.</li>
                <li>Sperm DNA fragmentation testing where appropriate, to look at the genetic integrity of sperm.</li>
                <li>Evaluation of hormonal, lifestyle and medical factors that can reduce male fertility.</li>
                <li>Guidance on treatment, lifestyle changes or advanced procedures like ICSI when indicated.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Fertility Treatments We Offer
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Ovulation Induction
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Medicines that help the ovaries release eggs regularly, commonly used in PCOS and other ovulation disorders.</li>
                <li>Careful ultrasound monitoring to time intercourse or IUI and to reduce the risk of overstimulation.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Intrauterine Insemination (IUI)
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Prepared sperm are placed directly into the uterus around the time of ovulation.</li>
                <li>Often considered when the tubes are open and the sperm parameters are mildly affected, or in unexplained infertility.</li>
                <li>A simple, short outpatient procedure with minimal discomfort.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                In Vitro Fertilisation (IVF)
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Eggs are collected from the ovaries and fertilised with sperm in the laboratory, and the resulting embryos are transferred to the uterus.</li>
                <li>Commonly advised for blocked tubes, endometriosis, low egg reserve, repeated IUI failure or unexplained infertility.</li>
                <li>The plan is tailored to your age, hormone levels and ovarian response.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                ICSI (Intracytoplasmic Sperm Injection)
              </h3>
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>A single healthy sperm is injected directly into an egg during IVF.</li>
                <li>Mainly recommended in male-factor infertility, such as low count or poor motility, or when previous fertilisation has failed.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Your IVF Journey: Step by Step
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Step 1, consultation and tests:</strong> Evaluation of both partners and a clear treatment recommendation.
                </li>
                <li>
                  <strong>Step 2, ovarian stimulation:</strong> Injectable medicines encourage several eggs to mature, with regular scans and blood tests to track your response.
                </li>
                <li>
                  <strong>Step 3, egg retrieval:</strong> A short procedure performed under anaesthesia to collect the eggs.
                </li>
                <li>
                  <strong>Step 4, fertilisation and embryo culture:</strong> Eggs are fertilised by IVF or ICSI and embryos are monitored in the laboratory for several days.
                </li>
                <li>
                  <strong>Step 5, embryo transfer:</strong> One or more selected embryos are transferred into the uterus, usually a quick and relatively comfortable procedure.
                </li>
                <li>
                  <strong>Step 6, pregnancy test:</strong> A blood test is done after about two weeks, followed by early scans and continued antenatal care if you conceive.
                </li>
              </ul>

              <p className="text-gray-700">
                At each step your doctor explains the medicines, timelines and possible risks, including ovarian hyperstimulation, so there are no surprises.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Advanced Laboratory and Technology Support
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>GERI time-lapse embryo incubation: Embryos can be observed continuously without repeatedly removing them from stable incubator conditions, which supports detailed monitoring in the laboratory.</li>
                <li>Modern semen analysis and DNA fragmentation testing: A fuller picture of male fertility.</li>
                <li>3D and 4D ultrasound: Precise follicle monitoring and uterine assessment.</li>
                <li>Advanced embryology practices: Careful handling and culture of eggs, sperm and embryos by trained professionals.</li>
              </ul>

              <p className="text-gray-700">
                An honest note on add-ons: Some extra techniques have not been proven to raise live-birth rates for every patient. We suggest an add-on only when there is a clear reason, and we tell you what the evidence does and does not show.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Surgical Care That Supports Fertility
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Diagnostic hysteroscopy: A camera-guided look inside the uterus to find polyps, adhesions or a septum that can affect implantation.</li>
                <li>Hysteroscopic polypectomy: Removal of polyps without cuts, usually as a day-care procedure.</li>
                <li>Laparoscopic myomectomy: Removal of fibroids while preserving the uterus for future pregnancy.</li>
                <li>Laparoscopic cystectomy: Removal of ovarian cysts while protecting healthy ovarian tissue.</li>
                <li>Endometriosis surgery: 3D laparoscopic excision of endometriosis and adhesions to relieve pain and improve fertility prospects.</li>
              </ul>

              <p className="text-gray-700">
                Treating these problems first can sometimes allow natural conception or make later IVF more effective.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Conditions We Commonly Treat
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>PCOS/PCOD and irregular or absent ovulation.</li>
                <li>Endometriosis and pelvic adhesions.</li>
                <li>Uterine fibroids, polyps and septum.</li>
                <li>Blocked or damaged fallopian tubes.</li>
                <li>Male factor infertility, including low sperm count and poor motility.</li>
                <li>Age-related decline in egg reserve.</li>
                <li>Recurrent IUI or IVF failure.</li>
                <li>Unexplained infertility.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Emotional Support Throughout Treatment
              </h2>

              <p className="mb-4 text-gray-700">
                Fertility treatment can bring hope, anxiety and disappointment, sometimes in the same week. Your feelings are valid.
              </p>

              <p className="mb-4 text-gray-700">
                We take time to answer questions from both partners, and encourage open discussion about expectations and next steps.
              </p>

              <p className="mb-4 text-gray-700">
                If a cycle does not succeed, we review it carefully with you, explain possible reasons and discuss the best way forward without blame.
              </p>

              <p className="text-gray-700">
                Please look after your wellbeing too: rest, share your worries with someone you trust and ask for counselling support when you need it.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Healthy Habits That Support Fertility
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Maintain a healthy weight through balanced meals and regular, moderate exercise.</li>
                <li>Take folic acid and other supplements only as advised by your doctor.</li>
                <li>Avoid smoking, tobacco and excess alcohol, which can reduce fertility in both partners.</li>
                <li>Manage stress, sleep well and treat thyroid, diabetes or blood pressure problems under medical guidance.</li>
                <li>Do not delay consultation, especially if the woman is over 35.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Consult an Infertility Specialist?
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>You have been trying for 12 months without success (6 months if the woman is 35 or above).</li>
                <li>Your periods are irregular, absent or very painful.</li>
                <li>You have a known history of PCOS, endometriosis, fibroids or tubal problems.</li>
                <li>You have had pelvic infections, pelvic surgery or recurrent miscarriages.</li>
                <li>Your partner has a known low sperm count or abnormal semen report.</li>
                <li>You have had unsuccessful IUI or IVF elsewhere and want a second opinion.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Fertility Consultation Today
              </h2>

              <p className="mb-4 text-gray-700">
                Every family story is different, and so is every fertility plan. Take the first step towards answers with a caring specialist who will walk beside you.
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