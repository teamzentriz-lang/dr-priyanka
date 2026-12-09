import Link from "next/link";
import {
  Globe,
  Mail,
  MapPin,
  Phone,
  Shield,
} from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function GynaecologistAppointmentCivilLines() {
  const faqs = [
    {
      q: "How can I book a gynaecologist appointment near Civil Lines, Moradabad?",
      a: "You can call the clinic or submit the enquiry form on this website with your preferred date and time. The team will confirm your appointment promptly.",
    },
    {
      q: "Is Dr. Priyanka a female gynaecologist?",
      a: "Yes, Dr. Priyanka is a lady gynaecologist, and many women find it comforting to discuss personal health concerns with a female doctor.",
    },
    {
      q: "Do I need an appointment, or can I walk in?",
      a: "Booking in advance is recommended so that you receive adequate time and avoid waiting. For urgent concerns, please call the clinic directly.",
    },
    {
      q: "Is my consultation private and confidential?",
      a: "Yes. Your information, history and reports are kept strictly confidential.",
    },
    {
      q: "Can I consult for PCOS and irregular periods?",
      a: "Yes. Dr. Priyanka evaluates and treats PCOS, PCOD and all types of menstrual problems with a personalised approach.",
    },
    {
      q: "When should I visit a doctor after a positive pregnancy test?",
      a: "It is advisable to consult a gynaecologist as early as possible, ideally in the first few weeks, to confirm the pregnancy, begin supplements and plan your antenatal care.",
    },
    {
      q: "How long should we try before consulting for infertility?",
      a: "If you are under 35 and have not conceived after one year of regular attempts, or if you are 35 or older and have tried for six months, an evaluation is recommended. Consult earlier if you have irregular cycles or known health issues.",
    },
    {
      q: "Is a gynaecology check-up painful?",
      a: "Most check-ups are comfortable. Any examination is explained in advance and done gently. You can always ask questions or request a pause.",
    },
    {
      q: "Can unmarried women or teenagers consult a gynaecologist?",
      a: "Yes. Anyone with menstrual, hormonal or reproductive health concerns can consult, and teenagers are welcomed with sensitivity and respect.",
    },
    {
      q: "What should I carry for my appointment?",
      a: "Bring previous medical reports, ultrasound scans, a list of current medicines, and the date of your last period.",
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
                Gynaecologist Appointment near Civil Lines, Moradabad: Caring,
                Confidential Womens Healthcare with Dr. Priyanka
              </h1>

              <p className="mb-4 font-serif text-xl text-green-800">
                Your Health, Her Priority
              </p>

              <p className="mb-4 text-gray-700">
                Your health deserves attention that is timely, respectful and
                easy to access. If you are searching for a gynaecologist
                appointment near Civil Lines, Moradabad, Dr. Priyanka offers
                compassionate, evidence-based womens healthcare for every stage
                of life, from the first period to pregnancy, motherhood and
                menopause.
              </p>

              <p className="mb-4 text-gray-700">
                Many women delay a visit to the gynaecologist because of
                hesitation, a busy routine or the belief that a problem will
                settle by itself. Small symptoms, however, often have simple
                solutions when they are caught early. A conversation with a
                trusted lady doctor can bring clarity, relief and peace of
                mind.
              </p>

              <p className="mb-4 text-gray-700">
                Booking a consultation is quick, and you can reach Dr.
                Priyankas clinic easily from Civil Lines and nearby areas of
                Moradabad.
              </p>

              <p className="mb-4 text-gray-700">
                📞 Book an appointment: +91 90797 65578 | 📍 A2, near Old
                Roadways, Gandhi Nagar, Civil Lines, Moradabad
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Choose Dr. Priyanka for Your Gynaecologist Appointment in
                Moradabad?
              </h2>

              <p className="mb-4 text-gray-700">
                Choosing a gynaecologist is a personal decision. You need a
                doctor who listens, explains clearly and treats you with
                dignity. Women who visit Dr. Priyanka value the following:
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>A patient, private consultation:</strong> You are
                  given time to describe your concerns without feeling rushed
                  or judged.
                </li>
                <li>
                  <strong>Clear explanations:</strong> Every diagnosis, test
                  and treatment option is explained in simple language so that
                  you can decide with confidence.
                </li>
                <li>
                  <strong>Personalised treatment plans:</strong> No two women
                  have the same health history. Your care plan is built around
                  your age, symptoms, lifestyle and goals.
                </li>
                <li>
                  <strong>Complete care under one roof:</strong> From routine
                  check-ups and ultrasound guidance to pregnancy care and
                  fertility advice, you do not have to run from place to place.
                </li>
                <li>
                  <strong>A comfortable, confidential environment:</strong>{" "}
                  Your privacy is respected at every step of the visit.
                </li>
                <li>
                  <strong>Convenient location:</strong> The clinic is easy to
                  reach for families living in Civil Lines, Moradabad and
                  surrounding localities.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Conditions and Concerns Treated by Dr. Priyanka
              </h2>

              <p className="mb-4 text-gray-700">
                A gynaecologist looks after the female reproductive system and
                overall hormonal and reproductive wellbeing. You can book an
                appointment with Dr. Priyanka for any of the following
                concerns.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Irregular, Painful or Heavy Periods
                  </h3>
                  <p className="text-gray-700">
                    Periods that come too early, too late, too heavy or with
                    severe pain are not something you simply have to put up
                    with. Irregular menstrual cycles can be linked to hormonal
                    imbalance, PCOS, thyroid problems, stress, fibroids or
                    other conditions.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    PCOS and PCOD Treatment
                  </h3>
                  <p className="text-gray-700">
                    Polycystic ovary syndrome can show up as irregular periods,
                    weight gain, acne, excess facial hair, hair thinning and
                    difficulty in conceiving. PCOS can be managed effectively
                    with lifestyle guidance, diet advice, medication and
                    regular monitoring.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Pregnancy Care and Antenatal Check-Ups
                  </h3>
                  <p className="text-gray-700">
                    Dr. Priyanka offers complete antenatal support, including
                    early pregnancy confirmation, regular check-ups, ultrasound
                    guidance, nutrition and supplement advice, and monitoring
                    of both mother and baby.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    High-Risk Pregnancy Guidance
                  </h3>
                  <p className="text-gray-700">
                    Some pregnancies need extra attention because of conditions
                    such as diabetes, high blood pressure, thyroid disorders,
                    previous complications or advanced maternal age. Early
                    identification and close follow-up make a major difference.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Infertility Evaluation and Treatment
                  </h3>
                  <p className="text-gray-700">
                    Difficulty in conceiving can be emotionally exhausting. A
                    gynaecologist can assess ovulation, hormonal health, the
                    uterus and fallopian tubes, and suggest the right next
                    steps.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Vaginal Infections, White Discharge and Itching
                  </h3>
                  <p className="text-gray-700">
                    Unusual discharge, itching, burning or a foul smell are
                    common complaints, and most are easily treatable. A timely
                    examination ensures accurate diagnosis and the right
                    treatment.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Fibroids, Ovarian Cysts and Pelvic Pain
                  </h3>
                  <p className="text-gray-700">
                    Persistent lower abdominal pain, heavy bleeding or a
                    feeling of pressure may point to fibroids, cysts or other
                    conditions. Through examination and appropriate
                    investigations, Dr. Priyanka determines whether simple
                    monitoring, medication or further treatment is required.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Family Planning and Contraception Advice
                  </h3>
                  <p className="text-gray-700">
                    Choosing the right method of contraception is a personal
                    decision that depends on your health, age and future plans.
                    Dr. Priyanka explains the available options, including
                    their benefits and limitations.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Adolescent Gynaecology
                  </h3>
                  <p className="text-gray-700">
                    Young girls often have questions about periods, hygiene,
                    cramps and body changes. A gentle, informative consultation
                    helps them and their parents understand what is normal and
                    what needs attention.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Menopause and Perimenopause Care
                  </h3>
                  <p className="text-gray-700">
                    Hot flushes, mood changes, sleep problems, irregular
                    bleeding and bone health concerns can affect quality of
                    life during menopause. With the right advice and treatment,
                    this stage can be managed comfortably and confidently.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Routine Womens Health Check-Ups
                  </h3>
                  <p className="text-gray-700">
                    Preventive care is one of the best investments in your
                    health. Regular gynaecological check-ups, including breast
                    and pelvic examination and screening advice, help detect
                    problems early.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Book a Gynaecologist Appointment?
              </h2>

              <p className="mb-4 text-gray-700">
                You do not need to wait for severe symptoms. Consider booking a
                consultation if you notice any of the following:
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Missed, delayed or irregular periods</li>
                <li>Very heavy bleeding or bleeding between periods</li>
                <li>Severe period pain that disrupts daily life</li>
                <li>Pain in the lower abdomen or pelvis</li>
                <li>Unusual vaginal discharge, itching or odour</li>
                <li>Pain during intercourse</li>
                <li>Difficulty conceiving after trying for several months</li>
                <li>A positive pregnancy test or suspected pregnancy</li>
                <li>
                  Weight gain, acne or excess hair growth with irregular cycles
                </li>
                <li>Symptoms of menopause</li>
                <li>A routine check-up that you have been postponing</li>
              </ul>

              <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-5">
                <h3 className="mb-2 font-semibold text-red-700">
                  Seek immediate medical attention
                </h3>
                <p className="text-gray-700">
                  If you experience sudden severe pain, very heavy bleeding or
                  any pregnancy emergency, seek immediate medical attention.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Expect During Your First Visit
              </h2>

              <p className="mb-4 text-gray-700">
                Many women feel nervous before their first gynaecology visit.
                Knowing what happens can make the experience far more
                comfortable.
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Warm welcome and brief history:</strong> You will be
                  asked about your symptoms, menstrual cycle, medical history,
                  medicines and any previous treatment.
                </li>
                <li>
                  <strong>Open conversation:</strong> You can ask any question
                  freely. Nothing is too small or too personal to discuss.
                </li>
                <li>
                  <strong>Examination, only if needed:</strong> Any examination
                  is explained beforehand and performed with care and respect
                  for your comfort and privacy.
                </li>
                <li>
                  <strong>Tests and ultrasound, if required:</strong>{" "}
                  Investigations are advised only when they are truly necessary
                  for diagnosis.
                </li>
                <li>
                  <strong>Clear treatment plan:</strong> You leave with a
                  simple, practical plan, along with guidance on diet,
                  lifestyle and follow-up.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Book a Gynaecologist Appointment near Civil Lines,
                Moradabad
              </h2>

              <p className="mb-4 text-gray-700">Booking is simple:</p>

              <ol className="list-decimal space-y-2 pl-5 text-gray-700">
                <li>
                  Call the clinic or send an enquiry through the contact form
                  on this website.
                </li>
                <li>
                  Share your name, preferred date and a short note about your
                  concern.
                </li>
                <li>
                  Receive your appointment confirmation and visit at the
                  scheduled time.
                </li>
              </ol>

              <p className="mt-4 text-gray-700">
                Call now to book your appointment with Dr. Priyanka. Early
                consultation can bring faster relief, and the clinic team is
                happy to answer your questions before you visit.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Early Consultation Matters
              </h2>

              <p className="mb-4 text-gray-700">
                Women often put their own health last while caring for family,
                work and home. Yet conditions such as PCOS, thyroid-related
                menstrual problems, infections and fibroids respond best when
                treated early. Regular check-ups also help you:
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Detect problems before they become complicated</li>
                <li>Protect your fertility and plan pregnancy at the right time</li>
                <li>Manage hormonal changes with confidence</li>
                <li>Reduce long-term health risks</li>
                <li>Gain peace of mind about your body and your health</li>
              </ul>

              <p className="mt-4 text-gray-700">
                A single appointment can answer questions you have carried for
                months.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Healthy Habits Recommended for Women
              </h2>

              <p className="mb-4 text-gray-700">
                Along with medical care, small daily habits support
                reproductive and hormonal health:
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  Eat a balanced diet with plenty of vegetables, fruits,
                  protein and iron-rich foods
                </li>
                <li>Stay physically active, even with a daily walk</li>
                <li>Maintain a healthy weight</li>
                <li>Sleep well and manage stress</li>
                <li>Practise good intimate hygiene</li>
                <li>Take prescribed supplements regularly during pregnancy</li>
                <li>Never ignore changes in your cycle or body</li>
              </ul>

              <p className="mt-4 text-gray-700">
                Dr. Priyanka provides practical, personalised advice on these
                areas during consultation.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Serving Women from Civil Lines and Across Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Patients visit the clinic from Civil Lines, Moradabad city and
                nearby areas for gynaecology and pregnancy care. Whether you
                are a student, a working professional, a newly married woman,
                an expecting mother or a woman approaching menopause, you will
                find respectful, expert care that fits your needs.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Patients Value Most
              </h2>

              <p className="mb-4 text-gray-700">
                Women choose a gynaecologist they can trust. They look for a
                doctor who listens carefully, explains patiently, respects
                privacy and offers treatment that is honest and practical.
                These are the principles that guide every consultation at this
                clinic. Your comfort, understanding and health always come
                first.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Appointment Today
              </h2>

              <p className="mb-4 text-gray-700">
                Your health deserves attention, respect and expert care. If you
                are looking for the best gynaecologist in Civil Lines,
                Moradabad, take the first step today. A single conversation can
                bring clarity and relief.
              </p>

              <div className="rounded-2xl bg-[#F8F4EA] p-8 text-black">
                <div className="mb-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Call Now</p>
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
                        A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar
                        Pradesh 244001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="mt-1 shrink-0" size={20} />
                    <div>
                      <p className="font-semibold">Website</p>
                      <a
                        href="https://www.gynaecologistmoradabad.com"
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
                    className="rounded-lg bg-white px-6 py-3 font-semibold text-green-800 transition hover:bg-green-50"
                  >
                    <Phone className="mr-2 inline" size={18} />
                    Book Appointment
                  </Link>

                  <Link
                    href="/services"
                    className="rounded-lg border-2 border-white px-6 py-3 font-semibold transition hover:bg-green-600"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="mb-6 font-serif text-3xl text-gray-900">
                Frequently Asked Questions (FAQ)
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

            <section className="mb-12">
              <div className="rounded-2xl bg-[#F8F4EA] p-8 text-black">
                <div className="flex items-start gap-3">
                  <Shield className="mt-1 shrink-0" size={20} />
                  <div>
                    <p className="font-semibold">Disclaimer</p>
                    <p className="text-sm text-gray-600">
                      This content is for general information and does not
                      replace personal medical advice. Please consult a
                      qualified doctor for diagnosis and treatment.
                    </p>
                  </div>
                </div>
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