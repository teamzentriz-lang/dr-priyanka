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

export default function NormalDeliverySpecialistKatghar() {
  const faqs = [
    {
      q: "Who is a good normal delivery specialist in Katghar, Moradabad?",
      a: "Dr. Priyanka is a lady gynaecologist in Moradabad who provides antenatal care and delivery guidance, supporting normal delivery wherever it is safe for mother and baby.",
    },
    {
      q: "Can every woman have a normal delivery?",
      a: "Not every woman, but many can. It depends on your health, your babys position and size, how labour progresses and other factors. Your doctor will guide you to the safest option.",
    },
    {
      q: "When should I start antenatal care?",
      a: "As early as possible, ideally as soon as pregnancy is confirmed. Early care improves outcomes for both mother and baby.",
    },
    {
      q: "Does exercise during pregnancy help in normal delivery?",
      a: "Safe, doctor-approved activity such as regular walking can help keep you fit and prepare your body for labour. Always check with your doctor before starting any exercise.",
    },
    {
      q: "Is normal delivery very painful?",
      a: "Labour involves pain, but it varies from woman to woman. There are ways to manage it, including breathing, relaxation, support and medical pain relief where suitable. Discuss your options in advance.",
    },
    {
      q: "Can I have a normal delivery after a previous caesarean?",
      a: "In some carefully selected cases, it may be possible, but it depends on your previous surgery and the current pregnancy. This needs individual assessment by your doctor.",
    },
    {
      q: "What if my baby is not in the right position?",
      a: "Babies often change position as pregnancy advances. Your doctor will monitor this and discuss the safest plan if the position does not change.",
    },
    {
      q: "How long does labour last?",
      a: "It varies widely. First labours are often longer than later ones. Your doctor and care team will monitor progress and support you throughout.",
    },
    {
      q: "When should I go to the hospital?",
      a: "Go when you have regular, strengthening contractions, when your waters break, if you have bleeding, or if you feel reduced movements of the baby. Follow the specific advice given by your doctor.",
    },
    {
      q: "What should I bring to my first antenatal visit?",
      a: "Please bring previous reports, scans, current medicines, details of earlier pregnancies and the date of your last period.",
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
                Normal Delivery Specialist in Katghar, Moradabad: Safe,
                Supportive Care for a Healthy Birth
              </h1>

              <p className="mb-4 leading-8 text-gray-700">
                Becoming a mother is one of the most beautiful and emotional
                experiences of your life. It is also a time filled with
                questions. Will I be able to have a normal delivery? How will I
                know when labour begins? Will my baby and I be safe? If you are
                looking for a normal delivery specialist in Katghar, Moradabad,
                Dr. Priyanka offers caring, evidence-based pregnancy and
                delivery support, guiding you patiently from the first
                check-up to the day you hold your baby.
              </p>

              <p className="leading-8 text-gray-700">
                Many women hope for a normal vaginal delivery because of its
                natural process, quicker recovery and early bonding with the
                baby. With regular antenatal care, healthy habits and a doctor
                you trust, many pregnancies can progress safely towards a
                normal birth. And whenever medical safety requires a different
                approach, you will be guided honestly and calmly, because the
                safety of you and your baby always comes first.
              </p>
            </section>

            {/* What Is Normal Delivery */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What Is a Normal Delivery?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                A normal delivery, also called a vaginal delivery, is the birth
                of a baby through the birth canal, without major surgery.
                Labour usually begins naturally, with regular contractions that
                open the cervix, followed by the babys descent and birth, and
                then delivery of the placenta.
              </p>

              <p className="leading-8 text-gray-700">
                Each labour is different. It may be quick for one woman and
                long for another. What matters most is careful monitoring,
                timely support and a doctor who knows when to wait patiently
                and when to act.
              </p>
            </section>

            {/* Benefits */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Benefits of a Normal Delivery
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                When it is safe for mother and baby, normal delivery offers
                several advantages:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>Faster recovery.</strong> Many women get up and walk
                  earlier and return to daily activities sooner than after
                  surgery.
                </li>
                <li>
                  <strong>No surgical wound.</strong> There is no abdominal
                  incision, which lowers the risk of wound infection.
                </li>
                <li>Shorter hospital stay in most cases.</li>
                <li>
                  <strong>Early bonding and breastfeeding.</strong> Mother and
                  baby can often be together soon after birth.
                </li>
                <li>Lower risk of some surgical complications.</li>
                <li>Easier future pregnancies in many cases.</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Every woman and every pregnancy is unique, so the safest mode
                of delivery is always decided on the basis of your health and
                your babys condition.
              </p>
            </section>

            {/* Why Choose */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Why Choose Dr. Priyanka as Your Normal Delivery Specialist in
                Katghar, Moradabad?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Choosing the doctor who will guide you through pregnancy and
                birth is a deeply personal decision. Women who consult Dr.
                Priyanka value:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>Care that begins early.</strong> Regular antenatal
                  visits, scans and tests help prepare your body and track your
                  babys growth.
                </li>
                <li>
                  <strong>Honest, balanced guidance.</strong> Normal delivery
                  is encouraged where it is safe, and any need for a different
                  approach is explained clearly and without pressure.
                </li>
                <li>
                  <strong>Patient communication.</strong> You and your family
                  can ask any question at any visit and receive simple, clear
                  answers.
                </li>
                <li>
                  <strong>Personalised birth planning.</strong> Your health,
                  your history and your preferences are discussed, so that you
                  feel informed and involved.
                </li>
                <li>
                  <strong>A lady doctor for comfort.</strong> Many women feel
                  more at ease discussing pregnancy and delivery with a female
                  gynaecologist.
                </li>
                <li>
                  <strong>Support through the whole journey.</strong> Care
                  continues from early pregnancy through labour and into
                  postnatal recovery.
                </li>
                <li>
                  <strong>Easy access from Katghar.</strong> The clinic is
                  conveniently reachable for expecting mothers in Katghar and
                  nearby areas of Moradabad, which matters when regular visits
                  are needed.
                </li>
              </ul>
            </section>

            {/* Antenatal Care */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                How Antenatal Care Prepares You for a Normal Delivery
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                A healthy pregnancy is the foundation of a smooth delivery. Dr.
                Priyankas antenatal care includes:
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Early Confirmation and Booking
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Confirming the pregnancy early allows timely supplements,
                    tests and guidance, setting the right course from the
                    start.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Regular Check-Ups
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Routine visits monitor your weight, blood pressure, the
                    babys growth and your overall wellbeing, so that any
                    concern is noticed early.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Scans and Tests
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Ultrasound examinations and blood and urine tests are
                    advised at appropriate times to check the babys
                    development, position and your own health, including
                    haemoglobin, blood sugar and thyroid where needed.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Nutrition and Supplements
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Iron, calcium, folic acid and other supplements, along with
                    practical diet advice, support both you and your baby.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Safe Exercise and Lifestyle Guidance
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Gentle activity such as walking and doctor-approved
                    exercises can help keep you fit, support circulation and
                    prepare your body for labour.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Screening for Risk Factors
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Conditions such as gestational diabetes, high blood
                    pressure, anaemia and thyroid problems are looked for and
                    managed early, improving the chances of a safe delivery.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Guidance on Labour and Birth
                  </h3>
                  <p className="leading-7 text-gray-700">
                    As your due date approaches, you will be told what to
                    expect, when to come to the hospital and how to recognise
                    true labour, so that you feel prepared rather than anxious.
                  </p>
                </div>
              </div>
            </section>

            {/* Tips */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Tips to Improve Your Chances of a Normal Delivery
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                While not every pregnancy can end in a normal birth, healthy
                habits can help:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Attend all antenatal check-ups and scans</li>
                <li>
                  Eat balanced meals and take your supplements regularly
                </li>
                <li>
                  Stay active with walking and doctor-approved exercises
                </li>
                <li>
                  Maintain healthy weight gain as advised by your doctor
                </li>
                <li>
                  Manage blood sugar and blood pressure if they are a concern
                </li>
                <li>
                  Learn about the stages of labour and practise breathing and
                  relaxation
                </li>
                <li>Get enough sleep and rest</li>
                <li>
                  Avoid smoking, tobacco and alcohol, and do not self-medicate
                </li>
                <li>
                  Stay positive and keep your family informed and supportive
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Dr. Priyanka offers practical, personalised advice on each of
                these during your visits.
              </p>
            </section>

            {/* Labour Signs */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Recognising the Signs of Labour
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Knowing when labour has begun helps you reach the hospital at
                the right time. Common signs include:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>
                  Regular tightening of the abdomen that becomes stronger,
                  longer and closer together
                </li>
                <li>Lower back pain or pressure in the pelvis</li>
                <li>
                  A bloody show, which is a mucus discharge mixed with blood
                </li>
                <li>Leaking or rupture of the waters</li>
                <li>A feeling that the baby has settled lower</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Contact your doctor promptly if you suspect labour, if your
                waters break, if you notice bleeding, or if you feel reduced
                movements of the baby.
              </p>
            </section>

            {/* When C Section */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                When Normal Delivery May Not Be the Safest Option
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                In some situations, a caesarean delivery may be safer for the
                mother, the baby or both. These can include:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>The baby is lying in an unfavourable position</li>
                <li>
                  Labour is not progressing despite adequate time and support
                </li>
                <li>Signs of distress in the baby</li>
                <li>
                  Placental problems, such as a placenta covering the cervix
                </li>
                <li>Certain medical conditions in the mother</li>
                <li>Some previous uterine surgeries</li>
                <li>Multiple pregnancy in certain situations</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                A good doctor is not one who insists on one mode of delivery,
                but one who guides you to the safest. Dr. Priyanka explains
                each option honestly, so that you and your family can make
                decisions with confidence.
              </p>
            </section>

            {/* Pain Relief */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Pain Relief and Comfort in Labour
              </h2>

              <p className="leading-8 text-gray-700">
                Many women worry about labour pain. There are ways to help,
                including breathing techniques, positions, supportive company,
                and medical pain relief options where available and suitable.
                Discuss your concerns and preferences with Dr. Priyanka well
                before your due date, so that you know what to expect and what
                choices exist for you.
              </p>
            </section>

            {/* After Delivery */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Care After Delivery: Recovery and Newborn Support
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Care continues after your baby is born:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>Rest and recovery.</strong> Guidance on healing,
                  hygiene, diet and movement.
                </li>
                <li>
                  <strong>Breastfeeding support.</strong> Early feeding advice
                  for you and your baby.
                </li>
                <li>
                  <strong>Newborn care guidance.</strong> Basic care, warmth,
                  cord care and danger signs to watch.
                </li>
                <li>
                  <strong>Postnatal check-up.</strong> A review of your
                  recovery, bleeding, blood pressure and emotional wellbeing.
                </li>
                <li>
                  <strong>Family planning advice.</strong> Safe, suitable
                  methods of contraception after delivery.
                </li>
                <li>
                  <strong>Emotional support.</strong> Mood changes after birth
                  are common, and help is available if you feel low or
                  overwhelmed.
                </li>
              </ul>
            </section>

            {/* First Time Mothers */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Support for First-Time Mothers and Their Families
              </h2>

              <p className="leading-8 text-gray-700">
                First pregnancies bring the most questions. Dr. Priyanka
                welcomes your husband and family into the conversation, because
                a well-informed family is the best support for a mother. Fears
                about pain, safety or the unknown are heard with patience and
                answered honestly. You will never be rushed, and no question is
                too small.
              </p>
            </section>

            {/* Serving Area */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Serving Expecting Mothers from Katghar and Across Moradabad
              </h2>

              <p className="leading-8 text-gray-700">
                Women from Katghar, Moradabad city and nearby localities visit
                the clinic for pregnancy confirmation, antenatal care, delivery
                planning and postnatal follow-up. Whether you are a first-time
                mother or expecting again, you will find respectful, attentive
                care that fits your needs.
              </p>
            </section>

            {/* Booking */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Book Your Appointment with a Normal Delivery Specialist in
                Katghar, Moradabad
              </h2>

              <p className="leading-8 text-gray-700">
                The earlier you begin antenatal care, the better prepared you
                and your baby will be. Do not wait for worries to build up. A
                single consultation can give you clarity, confidence and a
                clear plan for a safe and healthy delivery.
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