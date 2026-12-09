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

export default function HeavyBleedingDoctorKatghar() {
  const faqs = [
    {
      q: "Who is a good heavy bleeding doctor near Katghar, Moradabad?",
      a: "Dr. Priyanka is a lady gynaecologist in Moradabad who evaluates and treats heavy periods and abnormal bleeding with careful diagnosis and personalised treatment.",
    },
    {
      q: "How do I know if my period bleeding is too heavy?",
      a: "If you soak a pad every hour or two, pass large clots, bleed for more than seven days, or feel weak and tired because of your periods, you should consult a doctor.",
    },
    {
      q: "Is heavy bleeding during periods dangerous?",
      a: "It can lead to anaemia and weakness, and sometimes points to an underlying condition that needs treatment. That is why it should not be ignored.",
    },
    {
      q: "What tests will I need?",
      a: "This depends on your situation. Commonly advised tests include blood tests, thyroid tests and an ultrasound. Only the tests needed for your diagnosis are recommended.",
    },
    {
      q: "Will I need surgery for heavy periods?",
      a: "Not necessarily. Many women improve with medicines and treatment of the underlying cause. Surgery is considered only when it is needed, after full discussion with you.",
    },
    {
      q: "Can PCOS cause heavy bleeding?",
      a: "Yes. PCOS can cause irregular, delayed and sometimes very heavy periods, and it can be managed effectively with proper treatment.",
    },
    {
      q: "Is bleeding between periods normal?",
      a: "Occasional spotting can happen, but repeated bleeding between periods needs evaluation.",
    },
    {
      q: "Can teenagers consult for heavy periods?",
      a: "Yes. Teenagers are welcomed with sensitivity, and parents are free to join the consultation.",
    },
    {
      q: "Is bleeding after menopause serious?",
      a: "Any bleeding after menopause is abnormal and should be checked promptly by a gynaecologist.",
    },
    {
      q: "What should I bring to my appointment?",
      a: "Bring previous reports, scans, current medicines and details of your periods, including the last period date and how heavy the flow is.",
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
                Heavy Bleeding Doctor near Katghar, Moradabad: Expert, Caring
                Treatment for Heavy and Abnormal Periods
              </h1>

              <p className="mb-4 leading-8 text-gray-700">
                Heavy bleeding can disrupt your entire life. It can leave you
                tired, weak and anxious, force you to plan your day around the
                nearest washroom, and make you avoid work, travel, family
                events and even sleep. If you are searching for a heavy
                bleeding doctor near Katghar, Moradabad, Dr. Priyanka offers
                careful evaluation, clear answers and effective, personalised
                treatment in a private and respectful environment.
              </p>

              <p className="leading-8 text-gray-700">
                Many women silently suffer for months or even years, believing
                that heavy periods are simply normal for women. They are not.
                Heavy or abnormal bleeding is a symptom, and finding its cause
                is the first step to lasting relief. The good news is that most
                causes are treatable, especially when addressed early.
              </p>
            </section>

            {/* What Counts */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What Counts as Heavy Menstrual Bleeding?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Periods differ from woman to woman, but bleeding may be
                considered heavy if you notice:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>
                  Soaking through a pad or tampon every hour or two for several
                  hours
                </li>
                <li>
                  Needing to change pads at night or using double protection
                </li>
                <li>Passing large blood clots</li>
                <li>Periods lasting longer than seven days</li>
                <li>Bleeding that interferes with daily activities</li>
                <li>
                  Tiredness, dizziness, breathlessness or pale skin, which may
                  point to anaemia
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Doctors call this heavy menstrual bleeding or menorrhagia.
                Bleeding between periods, after intercourse or after menopause
                is also abnormal and needs medical evaluation.
              </p>
            </section>

            {/* Causes */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Common Causes of Heavy and Abnormal Bleeding
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Heavy bleeding has many possible causes. Identifying yours is
                essential for the right treatment.
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Hormonal Imbalance
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Irregular ovulation, especially in teenagers and women
                    approaching menopause, can cause the uterine lining to
                    build up and shed heavily.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    PCOS and PCOD
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Polycystic ovary syndrome can cause irregular, delayed and
                    sometimes very heavy periods, often along with weight gain,
                    acne and excess hair growth.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Uterine Fibroids
                  </h3>
                  <p className="leading-7 text-gray-700">
                    These non-cancerous growths in the uterus may cause heavy,
                    prolonged periods, pelvic pressure and pain.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Polyps
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Small growths in the uterine lining or cervix can cause
                    irregular or heavy bleeding, or spotting between periods.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Adenomyosis and Endometriosis
                  </h3>
                  <p className="leading-7 text-gray-700">
                    These conditions can cause heavy, painful periods and
                    pelvic pain.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Thyroid Disorders
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Both underactive and overactive thyroid can disturb
                    menstrual cycles.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Bleeding Disorders and Blood Thinners
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Some blood clotting problems, or certain medicines, can
                    increase menstrual blood loss.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Infections
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Pelvic infections can cause abnormal bleeding, discharge
                    and pain.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Pregnancy-Related Causes
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Miscarriage, ectopic pregnancy and other pregnancy
                    complications can cause heavy bleeding. This can be an
                    emergency.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Intrauterine Devices and Contraceptives
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Some contraceptive methods can change bleeding patterns,
                    and a review may be needed.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Other Causes
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Less commonly, abnormal growths or changes in the uterine
                    lining, including precancerous or cancerous conditions, may
                    cause abnormal bleeding. This is why persistent abnormal
                    bleeding should never be ignored.
                  </p>
                </div>
              </div>
            </section>

            {/* Why Choose */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Why Choose Dr. Priyanka as Your Heavy Bleeding Doctor in
                Katghar, Moradabad?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                When you are dealing with a distressing symptom, you need a
                doctor who listens, explains and acts with care. Women who
                consult Dr. Priyanka value:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>Thorough evaluation.</strong> Your cycle history,
                  symptoms, medical background and reports are reviewed
                  carefully to find the cause.
                </li>
                <li>
                  <strong>Gentle, respectful examination.</strong> Every step
                  is explained, and your comfort and privacy come first.
                </li>
                <li>
                  <strong>Personalised treatment.</strong> Whether you are a
                  teenager, a young woman planning a family, or approaching
                  menopause, your plan is tailored to you.
                </li>
                <li>
                  <strong>Honest advice.</strong> Investigations and treatments
                  are recommended only when needed, and options are explained
                  clearly.
                </li>
                <li>
                  <strong>A lady doctor for comfort.</strong> Many women feel
                  more at ease discussing menstrual and intimate concerns with
                  a female gynaecologist.
                </li>
                <li>
                  <strong>Focus on the whole woman.</strong> Anaemia, fatigue,
                  emotional stress and fertility plans are considered, not just
                  the bleeding itself.
                </li>
                <li>
                  <strong>Convenient location.</strong> The clinic is easily
                  accessible from Katghar and nearby areas of Moradabad.
                </li>
              </ul>
            </section>

            {/* Diagnosis */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                How Heavy Bleeding Is Diagnosed
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Dr. Priyanka begins with a detailed conversation about your
                periods, how many days and how heavy, any pain, clots,
                medicines, previous pregnancies and family history. Depending
                on your situation, the evaluation may include:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Physical and pelvic examination</li>
                <li>
                  Blood tests, including haemoglobin to check for anaemia,
                  thyroid tests and others as needed
                </li>
                <li>Pregnancy test, when relevant</li>
                <li>
                  Ultrasound scan to look at the uterus, ovaries and lining
                </li>
                <li>
                  Further tests, if required, to examine the uterine lining or
                  cavity
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Not every woman needs every test. The aim is to find the cause
                accurately without unnecessary investigations.
              </p>
            </section>

            {/* Treatment */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Treatment Options for Heavy Bleeding
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Treatment depends on the cause, your age, the severity of
                bleeding and your plans for pregnancy. Options may include:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Medicines to reduce blood loss and regulate cycles</li>
                <li>
                  Hormonal treatment to balance the uterine lining and cycle
                </li>
                <li>
                  Iron and nutritional supplements to correct anaemia and
                  restore energy
                </li>
                <li>
                  Treatment of underlying conditions, such as thyroid disorders
                  or PCOS
                </li>
                <li>
                  Procedures for polyps or lining-related causes, when
                  appropriate
                </li>
                <li>
                  Surgical options for fibroids or other structural problems in
                  selected cases, including minimally invasive approaches where
                  suitable
                </li>
                <li>
                  Lifestyle and diet guidance to support recovery and hormonal
                  health
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Many women improve with simple, non-surgical treatment. Surgery
                is considered only when needed, and always after careful
                counselling.
              </p>
            </section>

            {/* Anaemia */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Anaemia: The Hidden Effect of Heavy Bleeding
              </h2>

              <p className="leading-8 text-gray-700">
                Losing too much blood month after month can quietly drain your
                bodys iron stores. Signs of anaemia include constant tiredness,
                weakness, hair fall, breathlessness on climbing stairs,
                dizziness, headaches, pale skin and difficulty concentrating.
                Many women blame these symptoms on work or household stress and
                never connect them with heavy periods. Treating the bleeding
                and correcting anaemia together can help you feel like yourself
                again.
              </p>
            </section>

            {/* Emergency */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                When to Seek Medical Help Without Delay
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Please see a doctor soon, or go to the nearest hospital, if you
                experience:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Soaking a pad every hour for two or more hours</li>
                <li>
                  Bleeding with dizziness, fainting, fast heartbeat or
                  breathlessness
                </li>
                <li>Severe abdominal pain with bleeding</li>
                <li>
                  Heavy bleeding during pregnancy, or bleeding with a positive
                  pregnancy test
                </li>
                <li>Bleeding after menopause</li>
                <li>Bleeding after intercourse</li>
                <li>Bleeding between periods that keeps happening</li>
                <li>Heavy bleeding that is getting worse</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Do not wait to see if it settles on its own when these warning
                signs are present.
              </p>
            </section>

            {/* Life Stages */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Heavy Bleeding at Different Stages of Life
              </h2>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Teenagers
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Heavy or irregular periods are common in the first years
                    after periods begin, but severe bleeding, anaemia or no
                    improvement over time deserves evaluation. A gentle,
                    parent-friendly consultation can bring reassurance and the
                    right treatment.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Women in Their Twenties and Thirties
                  </h3>
                  <p className="leading-7 text-gray-700">
                    PCOS, fibroids, polyps, thyroid problems and stress are
                    common causes. Treatment is planned with your plans for
                    pregnancy in mind.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Women Approaching Menopause
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Hormonal changes often cause irregular and heavy bleeding.
                    Evaluation is important to rule out other causes and to
                    choose safe, effective treatment.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    After Menopause
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Any bleeding after menopause is abnormal and needs prompt
                    medical assessment.
                  </p>
                </div>
              </div>
            </section>

            {/* Tips */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Helpful Tips While You Seek Treatment
              </h2>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>
                  Note the dates and heaviness of your periods in a diary or
                  phone app
                </li>
                <li>Count pads or tampons used per day and note clots</li>
                <li>
                  Eat iron-rich foods such as leafy greens, pulses, jaggery,
                  dates and nuts, along with vitamin C sources
                </li>
                <li>Stay hydrated and rest when you feel weak</li>
                <li>
                  Do not take painkillers or hormonal pills on your own without
                  advice, as some medicines can worsen bleeding
                </li>
                <li>
                  Carry previous reports and scans to your appointment
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Your menstrual diary helps the doctor understand your pattern
                quickly and accurately.
              </p>
            </section>

            {/* Breaking Silence */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Breaking the Silence: Why Women Delay Treatment
              </h2>

              <p className="leading-8 text-gray-700">
                Many women hesitate to speak about heavy periods because of
                embarrassment, cultural silence, a busy household or the
                belief that it is part of being a woman. Some fear that
                treatment will mean surgery. Dr. Priyanka understands these
                concerns. Your questions are welcome, your privacy is protected
                and treatment is planned step by step, always with your
                consent. You do not have to suffer in silence.
              </p>
            </section>

            {/* Serving Area */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Caring for Women from Katghar and Across Moradabad
              </h2>

              <p className="leading-8 text-gray-700">
                Women from Katghar, Moradabad city and surrounding localities
                visit the clinic for menstrual problems, PCOS, fibroids,
                pregnancy care and routine womens health. Whether you are a
                student, a working professional, a homemaker or a mother, you
                will find expert, respectful care that fits your needs.
              </p>
            </section>

            {/* Booking */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Book Your Appointment with a Heavy Bleeding Doctor near
                Katghar, Moradabad
              </h2>

              <p className="leading-8 text-gray-700">
                Do not let heavy periods control your life. A timely
                consultation can identify the cause, protect you from anaemia
                and bring you relief.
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