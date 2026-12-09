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

export default function TopLadyDoctorKatghar() {
  const faqs = [
    {
      q: "Who is the top lady doctor in Katghar, Moradabad?",
      a: "Dr. Priyanka is a trusted lady gynaecologist in Moradabad, known for compassionate, personalised and confidential care for women of all ages.",
    },
    {
      q: "How can I book an appointment with a lady doctor in Katghar?",
      a: "You can call the clinic or submit the enquiry form on this website with your preferred date and time. The team will confirm your appointment.",
    },
    {
      q: "Is my consultation confidential?",
      a: "Yes. Your history, reports and conversation are kept strictly private.",
    },
    {
      q: "Can I consult for PCOS and irregular periods?",
      a: "Yes. Dr. Priyanka evaluates and treats PCOS, PCOD and all kinds of menstrual problems with a personalised approach.",
    },
    {
      q: "When should I see a doctor after a positive pregnancy test?",
      a: "It is best to consult as early as possible, ideally within the first few weeks, to confirm the pregnancy, begin supplements and plan your antenatal care.",
    },
    {
      q: "Can unmarried women and teenagers consult a gynaecologist?",
      a: "Yes. Anyone with menstrual, hormonal or reproductive health concerns can consult, and teenagers are welcomed with sensitivity and respect.",
    },
    {
      q: "Is a gynaecology check-up painful?",
      a: "Most check-ups are comfortable. Any examination is explained in advance and done gently, and you can ask questions or request a pause at any time.",
    },
    {
      q: "How long should we try to conceive before seeing a doctor?",
      a: "If you are under 35 and have not conceived after one year of regular attempts, or are 35 or older and have tried for six months, an evaluation is advised. Consult earlier if you have irregular periods or known health issues.",
    },
    {
      q: "Do I need an appointment, or can I walk in?",
      a: "Booking in advance is recommended so that you get adequate time and minimal waiting. For urgent concerns, please call the clinic directly.",
    },
    {
      q: "What should I bring to my appointment?",
      a: "Please bring previous reports, ultrasound scans, current prescriptions and the date of your last period.",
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
                Top Lady Doctor in Katghar, Moradabad: Trusted, Compassionate
                Womens Healthcare with Dr. Priyanka
              </h1>

              <p className="mb-4 leading-8 text-gray-700">
                When it comes to your health, comfort and trust matter as much
                as expertise. If you are looking for the top lady doctor in
                Katghar, Moradabad, Dr. Priyanka offers caring, confidential
                and evidence-based gynaecological care for women at every stage
                of life, from teenage years to pregnancy, motherhood and
                menopause.
              </p>

              <p className="leading-8 text-gray-700">
                Many women hesitate to discuss intimate health problems, even
                when they are worried or in discomfort. A lady doctor who
                listens patiently and explains clearly can make all the
                difference. At Dr. Priyankas clinic, you will find a warm,
                private environment where no question is too small and no
                concern is brushed aside.
              </p>
            </section>

            {/* Why Women Prefer Lady Doctor */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Why Women Prefer a Lady Doctor for Gynaecological Care
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Choosing a female gynaecologist is a personal decision, and for
                many women it brings real comfort. Common reasons include:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  Feeling at ease discussing periods, intimate health and
                  pregnancy
                </li>
                <li>Greater comfort during examinations</li>
                <li>
                  Trust and understanding of womens everyday health
                  experiences
                </li>
                <li>
                  Family approval and peace of mind, especially for younger
                  patients
                </li>
                <li>Easier communication on sensitive topics</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Whether you are visiting for the first time or have been
                postponing a check-up for months, a lady doctor you trust helps
                you take that step with confidence.
              </p>
            </section>

            {/* Why Choose Dr Priyanka */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Why Choose Dr. Priyanka as Your Lady Doctor in Katghar,
                Moradabad?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                A top lady doctor is defined by how well she cares for her
                patients, not only by credentials. Women who consult Dr.
                Priyanka value:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>Patient listening.</strong> You are given time to
                  describe your symptoms fully, without feeling rushed.
                </li>
                <li>
                  <strong>Simple, honest explanations.</strong> Your diagnosis,
                  tests and treatment options are explained in plain language
                  so that you can decide with confidence.
                </li>
                <li>
                  <strong>Personalised care.</strong> Your age, health history,
                  lifestyle and goals shape your treatment plan. There is no
                  one-size-fits-all approach.
                </li>
                <li>
                  <strong>Complete womens healthcare.</strong> From routine
                  check-ups and menstrual problems to pregnancy care and
                  fertility guidance, you receive comprehensive support in one
                  place.
                </li>
                <li>
                  <strong>Privacy and respect.</strong> Your information and
                  your consultation remain strictly confidential.
                </li>
                <li>
                  <strong>Ethical, practical advice.</strong> Tests and
                  treatments are recommended only when they are truly needed.
                </li>
                <li>
                  <strong>Easy access.</strong> The clinic is conveniently
                  reachable for women living in Katghar and nearby areas of
                  Moradabad.
                </li>
              </ul>
            </section>

            {/* Services */}
            <section>
              <h2 className="mb-5 text-2xl font-bold text-[#74122E]">
                Services Offered by Dr. Priyanka, Lady Doctor in Moradabad
              </h2>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Irregular, Painful and Heavy Periods
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Delayed, missed, very heavy or painful periods are common,
                    but they should not be ignored. They may be linked to
                    hormonal imbalance, PCOS, thyroid problems, fibroids or
                    stress. Dr. Priyanka investigates the cause and recommends
                    treatment that helps restore a healthy cycle and reduce
                    discomfort.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    PCOS and PCOD Management
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Irregular periods, weight gain, acne, excess hair growth
                    and difficulty in conceiving can all be signs of PCOS. With
                    the right combination of lifestyle guidance, nutrition
                    advice, medication and regular follow-up, PCOS can be
                    managed effectively. Treatment is adapted to whether you
                    wish to conceive now or later.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Pregnancy Care and Antenatal Check-Ups
                  </h3>
                  <p className="leading-7 text-gray-700">
                    From the first positive test to delivery planning, Dr.
                    Priyanka provides attentive care throughout pregnancy. This
                    includes early confirmation of pregnancy, regular
                    check-ups, ultrasound guidance, supplements, diet advice
                    and monitoring of the babys growth. If you are searching
                    for a pregnancy doctor in Katghar, Moradabad, an early
                    consultation helps you plan a safe and comfortable journey.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    High Risk Pregnancy Guidance
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Pregnancies affected by diabetes, high blood pressure,
                    thyroid disorders, anaemia, twins, previous complications
                    or advanced maternal age need closer monitoring. Careful
                    follow-up and timely action help protect both mother and
                    baby.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Infertility Evaluation and Guidance
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Trying to conceive without success can be emotionally
                    draining. Dr. Priyanka assesses ovulation, hormones and
                    reproductive health, and explains the next steps in a
                    supportive, practical way, so that you and your partner
                    feel informed and hopeful.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Vaginal Infections and White Discharge
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Itching, burning, unusual discharge or odour are very
                    common and usually treatable. A timely examination ensures
                    an accurate diagnosis and prevents recurring infections.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Fibroids, Ovarian Cysts and Pelvic Pain
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Persistent pelvic pain, heavy bleeding or a feeling of
                    pressure may point to fibroids, cysts or other conditions.
                    Appropriate examination and investigation help decide
                    whether monitoring, medication or further treatment is
                    needed.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Contraception and Family Planning
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Choosing the right method depends on your health, age and
                    plans for the future. Dr. Priyanka explains the available
                    options clearly, including benefits and limitations, so
                    that you can make a confident choice.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Adolescent Gynaecology
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Teenage girls and their parents often have questions about
                    periods, cramps, hygiene and body changes. A gentle,
                    informative consultation provides reassurance and correct
                    information.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Menopause Care
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Hot flushes, mood swings, sleep disturbance, irregular
                    bleeding and bone health concerns can disrupt daily life
                    around menopause. With proper advice and treatment, this
                    phase can be managed comfortably.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Preventive Womens Health Check-Ups
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Regular check-ups, including breast and pelvic examination
                    and screening advice, help detect problems early, when they
                    are easiest to treat.
                  </p>
                </div>
              </div>
            </section>

            {/* Signs to Consult */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Signs That You Should Consult a Lady Doctor
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Do not wait for symptoms to become severe. Consider booking an
                appointment if you notice:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Irregular, delayed or missed periods</li>
                <li>Very heavy bleeding or bleeding between periods</li>
                <li>Severe period pain</li>
                <li>Pain in the lower abdomen or pelvis</li>
                <li>Unusual vaginal discharge, itching or odour</li>
                <li>Pain during intercourse</li>
                <li>Difficulty in conceiving</li>
                <li>A suspected or confirmed pregnancy</li>
                <li>
                  Weight gain, acne or excess hair with irregular cycles
                </li>
                <li>Menopausal symptoms</li>
                <li>A routine check-up that you have been delaying</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                If you have sudden severe pain, very heavy bleeding or any
                pregnancy emergency, seek immediate medical help.
              </p>
            </section>

            {/* First Visit */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What Happens During Your First Visit?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Knowing what to expect makes the first visit much easier.
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>A warm welcome and short history.</strong> You will
                  be asked about your symptoms, menstrual cycle, medical
                  background and medicines.
                </li>
                <li>
                  <strong>An open conversation.</strong> You can ask anything
                  freely, in complete privacy.
                </li>
                <li>
                  <strong>A gentle examination, only if required.</strong> It
                  is explained beforehand and done with care for your comfort.
                </li>
                <li>
                  <strong>Tests or ultrasound, if needed.</strong>{" "}
                  Investigations are advised only when they are necessary for
                  diagnosis.
                </li>
                <li>
                  <strong>A clear treatment plan.</strong> You leave with a
                  simple plan and guidance on diet, lifestyle and follow-up.
                </li>
              </ul>
            </section>

            {/* Timely Consultation */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Why Timely Consultation Makes a Difference
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Women often put their families first and their own health last.
                Yet most gynaecological conditions respond best when addressed
                early. A timely visit can help you:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Identify problems before they become complicated</li>
                <li>
                  Protect your fertility and plan pregnancy at the right time
                </li>
                <li>Manage hormonal changes smoothly</li>
                <li>Reduce long-term health risks</li>
                <li>Gain peace of mind</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                One consultation can answer questions you have carried for a
                long time.
              </p>
            </section>

            {/* Healthy Habits */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Healthy Habits for Womens Wellbeing
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Daily habits support hormonal and reproductive health:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>
                  Eat a balanced diet with vegetables, fruits, protein and
                  iron-rich foods
                </li>
                <li>Stay active with regular walking or exercise</li>
                <li>Maintain a healthy weight</li>
                <li>Sleep well and manage stress</li>
                <li>Follow good intimate hygiene</li>
                <li>
                  Take prescribed supplements regularly during pregnancy
                </li>
                <li>Never ignore changes in your cycle or body</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Dr. Priyanka offers practical, personalised advice on all these
                points during consultation.
              </p>
            </section>

            {/* Serving Area */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Caring for Women from Katghar and Across Moradabad
              </h2>

              <p className="leading-8 text-gray-700">
                Women from Katghar, Moradabad city and surrounding localities
                visit the clinic for gynaecology and pregnancy care. Students,
                working women, homemakers, newly married women, expecting
                mothers and women approaching menopause all find respectful,
                expert care suited to their needs.
              </p>
            </section>

            {/* What Matters */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What Matters Most to Our Patients
              </h2>

              <p className="leading-8 text-gray-700">
                Women choose a lady doctor they can trust. They want honesty,
                patience, privacy and treatment that makes sense. These
                principles guide every consultation at this clinic. Your
                comfort, understanding and health always come first.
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