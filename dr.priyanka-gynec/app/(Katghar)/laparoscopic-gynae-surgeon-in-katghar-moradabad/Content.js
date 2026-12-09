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

export default function LaparoscopicGynaeSurgeonKatghar() {
  const faqs = [
    {
      q: "Who is the laparoscopic gynae surgeon in Katghar, Moradabad?",
      a: "Dr. Priyanka provides laparoscopic gynaecological care for women from Katghar and nearby areas of Moradabad, with careful evaluation, honest advice and personalised treatment planning.",
    },
    {
      q: "What is laparoscopic surgery in simple words?",
      a: "It is keyhole surgery in which the surgeon operates through very small incisions using a thin camera and fine instruments, instead of making one large cut.",
    },
    {
      q: "Is laparoscopic surgery painful?",
      a: "The surgery is done under anaesthesia, so you feel no pain during the procedure. Afterwards, discomfort is usually milder than with open surgery and is managed with medicines.",
    },
    {
      q: "How long is the hospital stay and recovery?",
      a: "This depends on the type of surgery and your health. Many women go home sooner than after open surgery and gradually return to daily activities. Your doctor will give you an individual plan.",
    },
    {
      q: "Will I have visible scars?",
      a: "The incisions are small, and the marks usually fade over time.",
    },
    {
      q: "Can ovarian cysts or fibroids be removed laparoscopically?",
      a: "Many can, depending on their size, number, position and your overall health. This is decided after examination and scans.",
    },
    {
      q: "Will laparoscopic surgery affect my chances of pregnancy?",
      a: "When procedures are planned to protect healthy tissue, many women conceive afterwards. Discuss your plans for pregnancy openly during consultation so that surgery is planned accordingly.",
    },
    {
      q: "Is laparoscopic surgery suitable for everyone?",
      a: "Not always. Some conditions or previous surgeries may make an open or other approach safer. Your surgeon will recommend what is best for you.",
    },
    {
      q: "Do I always need surgery for gynaecological problems?",
      a: "No. Many conditions can be managed with medicines, lifestyle changes or monitoring. Surgery is advised only when it is needed.",
    },
    {
      q: "What should I bring to my consultation?",
      a: "Please bring all previous reports, ultrasound scans, prescriptions, details of any earlier surgeries and the date of your last period.",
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
                Laparoscopic Gynae Surgeon in Katghar, Moradabad: Advanced
                Keyhole Surgery with Safe, Compassionate Care
              </h1>

              <p className="mb-4 leading-8 text-gray-700">
                Being told that you may need surgery can bring worry, questions
                and sleepless nights. How big will the cuts be? How long will I
                stay in hospital? How soon can I return to my family and
                routine? If you are looking for a laparoscopic gynae surgeon in
                Katghar, Moradabad, Dr. Priyanka offers modern keyhole surgery
                for womens health conditions, with careful planning, honest
                guidance and compassionate support at every step.
              </p>

              <p className="leading-8 text-gray-700">
                Laparoscopic surgery, also called keyhole or minimally invasive
                surgery, allows many gynaecological problems to be treated
                through very small incisions instead of one large cut. For many
                women, this means less pain, less scarring and a quicker return
                to everyday life.
              </p>
            </section>

            {/* What Is Laparoscopic Surgery */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What Is Laparoscopic Gynaecological Surgery?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                In laparoscopic surgery, the surgeon makes a few tiny
                incisions, usually around the abdomen. A thin tube with a
                camera and light, called a laparoscope, is inserted to give a
                clear, magnified view of the uterus, ovaries, fallopian tubes
                and surrounding organs. Fine instruments are then passed
                through the other small openings to perform the procedure.
              </p>

              <p className="leading-8 text-gray-700">
                Because the camera shows the surgeon an enlarged, detailed
                view, delicate work can be done with great precision.
                Laparoscopy is used both to diagnose the cause of pelvic
                problems and to treat many of them in the same sitting,
                depending on your condition.
              </p>
            </section>

            {/* Benefits */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Benefits of Laparoscopic Surgery for Women
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                When suitable for your condition, laparoscopic surgery offers
                several advantages over traditional open surgery:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>Smaller incisions and minimal scarring.</strong>{" "}
                  Tiny cuts leave small marks that fade over time.
                </li>
                <li>
                  <strong>Less pain after surgery.</strong> Most women need
                  fewer pain medicines.
                </li>
                <li>
                  <strong>Shorter hospital stay.</strong> Many patients go home
                  sooner than after open surgery.
                </li>
                <li>
                  <strong>Faster recovery.</strong> Return to light daily
                  activities is generally quicker.
                </li>
                <li>
                  <strong>Lower risk of wound problems.</strong> Small
                  incisions reduce the chance of wound infection and hernia.
                </li>
                <li>
                  <strong>Better visualisation.</strong> Magnified views help
                  the surgeon work accurately.
                </li>
                <li>Less blood loss in many cases.</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Whether laparoscopy is right for you depends on your diagnosis,
                health condition, previous surgeries and the findings of your
                evaluation. Dr. Priyanka explains your options honestly,
                including when open or other approaches may be safer.
              </p>
            </section>

            {/* Why Choose */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Why Choose Dr. Priyanka as Your Laparoscopic Gynae Surgeon in
                Moradabad?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Choosing a surgeon is a decision based on trust. Women who
                consult Dr. Priyanka value:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>A clear diagnosis before any decision.</strong>{" "}
                  Surgery is advised only after proper examination and
                  investigation, and only when it is truly needed.
                </li>
                <li>
                  <strong>Honest guidance.</strong> If medicine or monitoring
                  is enough, you will be told so. If surgery is the best
                  option, you will understand exactly why.
                </li>
                <li>
                  <strong>Personalised surgical planning.</strong> Your age,
                  health history, family plans and preferences are carefully
                  considered.
                </li>
                <li>
                  <strong>Patient-friendly explanations.</strong> The
                  procedure, risks, benefits and recovery are explained in
                  simple language, and your family is welcome to ask questions.
                </li>
                <li>
                  <strong>A lady surgeon for comfort.</strong> Many women feel
                  more at ease discussing sensitive concerns with a female
                  doctor.
                </li>
                <li>
                  <strong>Support before and after surgery.</strong> From
                  preparation to follow-up, you are guided through every stage.
                </li>
                <li>
                  <strong>Easy access from Katghar.</strong> The clinic is
                  conveniently reachable for patients from Katghar and nearby
                  areas of Moradabad.
                </li>
              </ul>
            </section>

            {/* Conditions Treated */}
            <section>
              <h2 className="mb-5 text-2xl font-bold text-[#74122E]">
                Conditions Treated with Laparoscopic Gynaecological Surgery
              </h2>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Ovarian Cysts
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Many ovarian cysts are harmless and settle by themselves,
                    while others cause pain, pressure, twisting or other
                    complications. When removal is advised, laparoscopy often
                    allows the cyst to be taken out while protecting healthy
                    ovarian tissue, which is especially important for women who
                    wish to conceive in future.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Fibroids
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Fibroids are non-cancerous growths in the uterus that may
                    cause heavy periods, pelvic pain, pressure symptoms or
                    difficulty in conceiving. Depending on their size, number
                    and position, selected fibroids can be removed
                    laparoscopically.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Endometriosis
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Endometriosis can cause severe period pain, pelvic pain,
                    pain during intercourse and fertility problems. Laparoscopy
                    helps to confirm the diagnosis and treat visible disease,
                    bringing relief to many women.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Laparoscopic Hysterectomy
                  </h3>
                  <p className="leading-7 text-gray-700">
                    When removal of the uterus is medically necessary, for
                    example for heavy bleeding, large fibroids or other
                    conditions that have not responded to other treatment, a
                    laparoscopic approach may be possible in suitable patients.
                    This decision is always taken after thorough counselling.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Chronic Pelvic Pain
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Persistent pelvic pain that does not respond to medicines
                    needs proper investigation. Diagnostic laparoscopy can help
                    find hidden causes such as adhesions or endometriosis.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Infertility Evaluation and Treatment
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Laparoscopy can assess blocked fallopian tubes, pelvic
                    adhesions, endometriosis and other factors that may affect
                    conception. In selected cases, treatment can be done during
                    the same procedure, improving the chances of natural
                    conception.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Ectopic Pregnancy
                  </h3>
                  <p className="leading-7 text-gray-700">
                    When a pregnancy grows outside the uterus, prompt treatment
                    is essential. In suitable and stable patients, laparoscopic
                    surgery can be an effective option. An ectopic pregnancy is
                    an emergency, so please seek immediate help if you have
                    severe pain with a missed period or bleeding.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Tubal Procedures and Sterilisation
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Laparoscopy is also used for certain tubal procedures,
                    including permanent family planning, in women who have
                    decided after counselling.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Adhesions and Other Pelvic Conditions
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Scar tissue in the pelvis, often following infection or
                    previous surgery, can cause pain and fertility problems.
                    Laparoscopy allows careful assessment and treatment where
                    appropriate.
                  </p>
                </div>
              </div>
            </section>

            {/* Signs to Consult */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Signs That You May Need to Consult a Gynae Surgeon
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Please book a consultation if you experience:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Persistent or severe pelvic or lower abdominal pain</li>
                <li>Very heavy, prolonged or painful periods</li>
                <li>A lump or swelling in the abdomen detected on scan</li>
                <li>An ovarian cyst or fibroid found on ultrasound</li>
                <li>Pain during intercourse</li>
                <li>Difficulty in conceiving</li>
                <li>Bleeding between periods or after menopause</li>
                <li>
                  Medicines not giving relief for your gynaecological problem
                </li>
                <li>
                  A suggestion from another doctor that you may need surgery
                  and you want clear guidance
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                An early opinion can often prevent complications and help you
                choose the safest treatment.
              </p>
            </section>

            {/* Journey */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Your Journey: From Consultation to Recovery
              </h2>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 1: Consultation and Examination
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Dr. Priyanka listens to your symptoms, reviews your history
                    and reports, and performs a careful examination. You are
                    encouraged to ask every question.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 2: Investigations
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Ultrasound, blood tests and other investigations are
                    advised as required, to confirm the diagnosis and check
                    your fitness for surgery.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 3: Treatment Planning and Counselling
                  </h3>
                  <p className="leading-7 text-gray-700">
                    If surgery is needed, the procedure, benefits, risks,
                    alternatives and expected recovery are discussed in detail.
                    You decide only when you feel fully informed.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 4: Preparation
                  </h3>
                  <p className="leading-7 text-gray-700">
                    You receive clear instructions about fasting, medicines,
                    tests and what to bring. Following these carefully helps
                    surgery go smoothly.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 5: The Procedure
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Laparoscopic surgery is performed under anaesthesia, so you
                    do not feel pain during the procedure. The duration depends
                    on the type of surgery.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 6: Recovery and Follow-Up
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Most women begin walking soon after surgery, and the care
                    team guides you on pain control, wound care, diet and rest.
                    Follow-up visits ensure that healing is on track and
                    reports are reviewed.
                  </p>
                </div>
              </div>
            </section>

            {/* After Surgery */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What to Expect After Laparoscopic Surgery
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Recovery varies with the type of procedure and each womans
                health, but commonly:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>
                  Mild discomfort at the small incision sites and some shoulder
                  or abdominal discomfort from the gas used during surgery,
                  which settles within a few days
                </li>
                <li>
                  Early walking, which helps recovery and reduces complications
                </li>
                <li>
                  Gradual return to light daily activities in the days that
                  follow
                </li>
                <li>
                  Specific advice on lifting, driving, exercise and intimacy,
                  depending on your procedure
                </li>
                <li>
                  Regular follow-up to review progress and discuss reports
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Please contact your doctor promptly if you notice fever,
                worsening pain, heavy bleeding, redness or discharge from the
                wounds, or persistent vomiting.
              </p>
            </section>

            {/* Preparation Tips */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Preparing for Your Surgery: Helpful Tips
              </h2>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>
                  Share your full medical history, allergies and current
                  medicines
                </li>
                <li>Complete all advised tests before the date</li>
                <li>Follow fasting instructions strictly</li>
                <li>Arrange for a family member to accompany you</li>
                <li>Keep your reports, scans and prescriptions together</li>
                <li>
                  Ask every question that is on your mind. There are no silly
                  questions
                </li>
                <li>Plan some rest at home for the days after surgery</li>
              </ul>
            </section>

            {/* Common Fears */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Addressing Common Fears About Surgery
              </h2>

              <p className="leading-8 text-gray-700">
                Fear of surgery is natural. Many women worry about pain,
                anaesthesia, scars or being away from home. Open communication
                helps. When you understand your diagnosis, your options and
                your recovery plan, anxiety reduces and confidence grows. Dr.
                Priyanka takes time to address these fears, so that you feel
                safe, informed and supported before, during and after your
                procedure.
              </p>
            </section>

            {/* Serving Area */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Serving Women from Katghar and Across Moradabad
              </h2>

              <p className="leading-8 text-gray-700">
                Women from Katghar, Moradabad city and nearby areas consult
                Dr. Priyanka for gynaecological problems and surgical guidance.
                Whether you are young and planning a family, a mother managing
                a busy household, or a woman who has lived with pain for years,
                you will find respectful, expert care and a clear plan.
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