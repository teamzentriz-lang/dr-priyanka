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

export default function PcosSpecialistKatghar() {
  const faqs = [
    {
      q: "Who is a good PCOS specialist in Katghar, Moradabad?",
      a: "Dr. Priyanka is a lady gynaecologist in Moradabad who diagnoses and treats PCOS and PCOD with personalised care for periods, weight, skin, hair and fertility.",
    },
    {
      q: "Is PCOS curable?",
      a: "PCOS is a long-term condition that cannot usually be removed completely, but it can be controlled very effectively. With proper treatment and lifestyle changes, symptoms improve and many women lead healthy lives.",
    },
    {
      q: "Are PCOS and PCOD the same?",
      a: "The terms are often used interchangeably in everyday talk. Your doctor will explain your exact diagnosis and what it means for your treatment.",
    },
    {
      q: "Can I get pregnant if I have PCOS?",
      a: "Yes. Many women with PCOS conceive, sometimes naturally and sometimes with treatment. Early consultation and monitoring improve the chances.",
    },
    {
      q: "Do I need medicines for PCOS, or is diet enough?",
      a: "It depends on your symptoms and goals. Some women improve with lifestyle changes alone, while others need medicines as well. Your doctor will advise what suits you.",
    },
    {
      q: "Can thin women have PCOS?",
      a: "Yes. PCOS can occur in women of normal or low weight, so irregular periods should always be evaluated.",
    },
    {
      q: "Will PCOS affect my periods forever?",
      a: "With treatment and lifestyle management, many women achieve regular or more predictable cycles.",
    },
    {
      q: "Can PCOS cause hair fall and acne?",
      a: "Yes. Raised androgen levels can cause acne, scalp hair thinning and excess facial hair. These can be treated, though improvement takes time.",
    },
    {
      q: "When should I see a doctor for irregular periods?",
      a: "If your periods are often delayed, missed or very infrequent, or if you also have acne, hair changes or weight gain, it is wise to consult a gynaecologist.",
    },
    {
      q: "What should I bring to my appointment?",
      a: "Bring previous reports, ultrasound scans, current medicines and a note of your last few period dates.",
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
                PCOS Specialist in Katghar, Moradabad: Expert, Personalised
                Care for PCOS and PCOD
              </h1>

              <p className="mb-4 leading-8 text-gray-700">
                Irregular periods, sudden weight gain, stubborn acne, unwanted
                facial hair, thinning hair and difficulty in conceiving can
                leave you confused, frustrated and worried. If these problems
                sound familiar, you may be dealing with PCOS. If you are
                looking for a PCOS specialist in Katghar, Moradabad, Dr.
                Priyanka offers careful diagnosis, practical guidance and
                effective, personalised treatment in a warm and confidential
                setting.
              </p>

              <p className="leading-8 text-gray-700">
                PCOS is one of the most common hormonal conditions in women,
                yet many suffer for years without proper answers. The
                reassuring truth is that PCOS can be managed. With the right
                plan, many women regain regular cycles, improve their skin and
                weight, and go on to conceive and have healthy pregnancies.
              </p>
            </section>

            {/* What Is PCOS */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What Is PCOS?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Polycystic ovary syndrome, commonly called PCOS or PCOD, is a
                hormonal condition in which the bodys balance of reproductive
                hormones is disturbed. In many women, this leads to irregular
                ovulation, higher levels of male-type hormones (androgens) and,
                often, resistance to the action of insulin.
              </p>

              <p className="leading-8 text-gray-700">
                Despite the name, PCOS is not simply about cysts. Many women
                with PCOS have ovaries with multiple small follicles, but
                diagnosis depends on a combination of symptoms, hormone levels
                and ultrasound findings, assessed by a doctor.
              </p>
            </section>

            {/* Symptoms */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Common Signs and Symptoms of PCOS
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                PCOS looks different in every woman. You may notice some or
                many of these signs:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Irregular, delayed or missed periods</li>
                <li>
                  Very few periods in a year, or sometimes very heavy bleeding
                </li>
                <li>
                  Weight gain, especially around the abdomen, or difficulty
                  losing weight
                </li>
                <li>Acne, oily skin or pimples that do not settle</li>
                <li>Excess hair on the face, chest or abdomen</li>
                <li>Hair thinning or hair fall on the scalp</li>
                <li>
                  Darkening of skin around the neck, underarms or groin
                </li>
                <li>Difficulty in conceiving</li>
                <li>Mood swings, low energy and tiredness</li>
                <li>Sleep problems</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                If you have even a few of these, a proper evaluation is
                worthwhile. Early diagnosis makes treatment easier and helps
                prevent long-term complications.
              </p>
            </section>

            {/* Why Choose */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Why Choose Dr. Priyanka as Your PCOS Specialist in Katghar,
                Moradabad?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                PCOS is a long-term condition, so the doctor you choose becomes
                a partner in your health. Women who consult Dr. Priyanka value:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>Careful diagnosis.</strong> Your symptoms, cycle
                  history, examination, blood tests and ultrasound are reviewed
                  together to confirm PCOS and rule out other causes.
                </li>
                <li>
                  <strong>Treatment tailored to your goals.</strong> The plan
                  differs for a teenager, a woman who wants to conceive soon,
                  and one who wants regular cycles and healthy weight first.
                </li>
                <li>
                  <strong>Practical lifestyle guidance.</strong> Diet and
                  exercise advice is realistic and suited to your daily
                  routine, not a rigid chart you cannot follow.
                </li>
                <li>
                  <strong>A complete approach.</strong> Periods, skin, hair,
                  weight, fertility and emotional wellbeing are all addressed.
                </li>
                <li>
                  <strong>Patient listening.</strong> You are given time to
                  share your worries and ask questions without judgement.
                </li>
                <li>
                  <strong>A lady doctor for comfort.</strong> Many women prefer
                  discussing hormonal and intimate concerns with a female
                  gynaecologist.
                </li>
                <li>
                  <strong>Easy access from Katghar.</strong> The clinic is
                  convenient for patients from Katghar and nearby areas of
                  Moradabad, which helps when regular follow-up is needed.
                </li>
              </ul>
            </section>

            {/* Causes */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What Causes PCOS?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                The exact cause is not fully understood, but several factors
                are believed to play a role:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>Insulin resistance.</strong> The body does not
                  respond properly to insulin, leading to higher insulin levels
                  that can increase androgen production.
                </li>
                <li>
                  <strong>Hormonal imbalance.</strong> Changes in reproductive
                  hormones disturb ovulation.
                </li>
                <li>
                  <strong>Family history.</strong> PCOS often runs in families.
                </li>
                <li>
                  <strong>Weight and lifestyle.</strong> Weight gain,
                  inactivity and poor sleep can worsen symptoms, although PCOS
                  can also occur in women of normal weight.
                </li>
                <li>
                  <strong>Stress.</strong> Ongoing stress can affect hormonal
                  balance.
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Importantly, PCOS is not caused by anything you did wrong, and
                it is not a character flaw. It is a medical condition that
                deserves proper care.
              </p>
            </section>

            {/* Diagnosis */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                How PCOS Is Diagnosed
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                There is no single test for PCOS. Dr. Priyanka begins with a
                detailed discussion of your periods, weight changes, skin and
                hair concerns, family history and fertility plans. Evaluation
                may include:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>
                  Physical examination, including weight, blood pressure and
                  signs of excess hair or acne
                </li>
                <li>
                  Blood tests, such as hormone levels, thyroid tests, blood
                  sugar and, where needed, cholesterol and other parameters
                </li>
                <li>
                  Pelvic ultrasound to look at the ovaries and uterine lining
                </li>
                <li>
                  Tests to rule out other conditions that can mimic PCOS, such
                  as thyroid disease or raised prolactin
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Only the tests that are needed for you are advised, so that
                diagnosis is accurate without being excessive.
              </p>
            </section>

            {/* Treatment */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                PCOS Treatment Options
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Treatment is built around your symptoms and your life goals.
                There is no one-size-fits-all solution.
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Lifestyle and Diet Guidance
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Even modest weight loss in women who are overweight can
                    improve cycles, hormone balance and fertility. Dr. Priyanka
                    offers practical advice on balanced meals, portion control,
                    regular activity, sleep and stress management that you can
                    follow in your own home.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Medicines to Regulate Periods and Hormones
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Depending on your needs, medicines may be used to regulate
                    cycles, protect the uterine lining and reduce symptoms such
                    as acne and excess hair growth.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Treatment for Insulin Resistance
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Where insulin resistance or raised blood sugar is present,
                    appropriate treatment and monitoring help improve both
                    metabolic health and hormonal balance.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Treatment for Skin and Hair Concerns
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Acne, hair fall and unwanted hair can affect confidence
                    deeply. Targeted treatment, along with hormonal management,
                    can bring visible improvement over time. Patience and
                    consistency are important, as results take time.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Fertility Treatment for Women with PCOS
                  </h3>
                  <p className="leading-7 text-gray-700">
                    If you wish to conceive, medicines that help the ovaries
                    release eggs, along with timing guidance and monitoring,
                    can improve the chances of pregnancy. If needed, further
                    options are discussed step by step.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Long-Term Follow-Up
                  </h3>
                  <p className="leading-7 text-gray-700">
                    PCOS needs periodic review. Regular follow-up allows
                    treatment to be adjusted and helps monitor blood sugar,
                    cholesterol, blood pressure and weight over the years.
                  </p>
                </div>
              </div>
            </section>

            {/* PCOS and Pregnancy */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                PCOS and Pregnancy: Hope for Motherhood
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Many women with PCOS worry about whether they will be able to
                have a baby. PCOS can make ovulation irregular, which may delay
                pregnancy, but it does not mean you cannot conceive. With the
                right treatment, healthy lifestyle changes and professional
                monitoring, a large number of women with PCOS conceive and
                deliver healthy babies.
              </p>

              <p className="leading-8 text-gray-700">
                Women with PCOS may have a higher chance of certain pregnancy
                complications, such as gestational diabetes and high blood
                pressure, so early antenatal care and regular monitoring are
                valuable. If you are planning pregnancy, a preconception
                consultation helps you prepare in advance.
              </p>
            </section>

            {/* Long-Term Risks */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Possible Long-Term Risks If PCOS Is Left Untreated
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Ignoring PCOS can allow the condition to progress silently.
                Over time, untreated PCOS may be linked with:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Type 2 diabetes and insulin resistance</li>
                <li>High blood pressure and raised cholesterol</li>
                <li>Fertility problems</li>
                <li>
                  Thickening of the uterine lining due to infrequent periods
                </li>
                <li>Sleep apnoea</li>
                <li>Anxiety, low mood and reduced self-confidence</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Early treatment and regular follow-up greatly reduce these
                risks.
              </p>
            </section>

            {/* Habits */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Everyday Habits That Support PCOS Management
              </h2>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>
                  Eat regular, balanced meals with vegetables, fruits, protein
                  and whole grains
                </li>
                <li>Choose lower-sugar and less processed foods</li>
                <li>Walk, exercise or practise yoga on most days</li>
                <li>Aim for healthy sleep of seven to eight hours</li>
                <li>
                  Manage stress through relaxation, hobbies or talking to
                  someone you trust
                </li>
                <li>Avoid crash diets and unsupervised supplements</li>
                <li>Track your periods in a diary or app</li>
                <li>Attend follow-up visits even when you feel better</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Small, steady changes often make the biggest difference over
                time.
              </p>
            </section>

            {/* Teenagers */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                PCOS in Teenagers and Young Women
              </h2>

              <p className="leading-8 text-gray-700">
                Irregular periods are common in the first couple of years after
                menstruation begins, but persistent irregularity with acne,
                excess hair or weight gain deserves attention. A gentle,
                parent-friendly consultation provides clear answers and starts
                healthy habits early, protecting long-term health.
              </p>
            </section>

            {/* Emotional Wellbeing */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Emotional Wellbeing and PCOS
              </h2>

              <p className="leading-8 text-gray-700">
                PCOS affects more than the body. Changes in weight, skin and
                hair, along with worries about fertility, can lead to stress,
                low self-esteem and anxiety. These feelings are real and
                deserve support. Dr. Priyanka listens with empathy and treats
                you as a whole person, not only a set of reports. You are not
                alone, and you do not have to manage this by yourself.
              </p>
            </section>

            {/* Serving Area */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Serving Women from Katghar and Across Moradabad
              </h2>

              <p className="leading-8 text-gray-700">
                Women from Katghar, Moradabad city and nearby areas visit the
                clinic for PCOS, menstrual problems, fertility concerns,
                pregnancy care and routine womens health. Whether you are a
                student, a working professional, a newly married woman or a
                mother, you will find respectful, expert care shaped around
                your needs.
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