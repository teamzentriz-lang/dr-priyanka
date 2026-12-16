import Link from "next/link";
import { Globe, Mail, MapPin, Phone, Shield } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function PainlessDeliveryDoctorCivilLines() {
  const faqs = [
    {
      q: "Does painless delivery cause back pain later?",
      a: "Long-term back pain is not caused by the epidural. Backache after pregnancy is more commonly linked to pregnancy itself and posture.",
    },
    {
      q: "At what stage is the epidural given?",
      a: "Usually once labour is well established. Timing is decided by your doctor based on your progress and comfort.",
    },
    {
      q: "Is painless delivery safe for mother and baby?",
      a: "When done by trained specialists after proper evaluation, epidural analgesia is widely considered safe. Continuous monitoring further protects you and your baby.",
    },
    {
      q: "Can I walk or move during labour?",
      a: "Movement depends on the technique and your condition. Advanced low-dose options may allow more freedom, and our team will guide you.",
    },
    {
      q: "Can I choose painless delivery in advance?",
      a: "Yes. Discuss it during antenatal visits so we can assess your suitability and prepare early.",
    },
    {
      q: "Will I be able to breastfeed soon after birth?",
      a: "Yes, in most cases. Skin-to-skin contact and early breastfeeding support are part of our golden hour care.",
    },
    {
      q: "Can I have painless delivery after a previous caesarean?",
      a: "It depends on your history and the reason for the earlier caesarean. Dr. Priyanka will assess you and advise on the safest option.",
    },
    {
      q: "Is painless delivery suitable for first-time mothers?",
      a: "Yes. Many first-time mothers choose it because labour can be longer, and pain relief helps them cope better.",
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
                Painless Delivery Doctor Near Civil Lines, Moradabad
              </h1>

              <p className="mb-4 font-serif text-xl text-green-800">
                A Calmer Way to Welcome Your Baby
              </p>

              <p className="mb-4 text-gray-700">
                Fear of labour pain is one of the biggest worries for expecting
                mothers. Many women in Civil Lines, Moradabad search for a
                trusted doctor who can make childbirth comfortable without
                compromising safety.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri at Dr. Priyanka Gynaec offers modern
                painless delivery options. They are supported by continuous
                monitoring, one-on-one nursing and expert supervision.
              </p>

              <p className="mb-4 text-gray-700">
                Our philosophy, &quot;Her Health First,&quot; means we listen
                to your fears, explain every step and respect your birth
                choices.
              </p>

              <p className="mb-4 text-gray-700">
                Whether this is your first pregnancy or your second, our aim is
                a safe, dignified and positive birth experience for mother and
                baby.
              </p>

              <p className="mb-4 text-gray-700">
                The clinic is easily reachable for families from Civil Lines,
                Gandhi Nagar and nearby localities of Moradabad.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Our Painless Labour Options
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Epidural analgesia:</strong> A thin catheter is
                  placed in the lower back by a trained specialist. Medicine
                  can be adjusted during labour for steady comfort.
                </li>
                <li>
                  <strong>Walking epidural assistance:</strong> Advanced
                  low-dose techniques aim to keep pain relief effective while
                  allowing more freedom of movement, where suitable.
                </li>
                <li>
                  <strong>Active birthing support:</strong> We encourage
                  movement and comfortable positions during labour, which can
                  help it progress.
                </li>
                <li>
                  <strong>Non-medical comfort measures:</strong> Breathing
                  guidance, relaxation, a calm room and one-on-one nursing
                  complement medical pain relief.
                </li>
                <li>
                  <strong>Individual plan:</strong> Not every option suits
                  every woman. Dr. Priyanka reviews your history, blood tests
                  and pregnancy progress before recommending the safest choice.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Safety and Technology You Can Trust
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  Continuous electronic fetal monitoring lets the team detect
                  changes in your baby&apos;s heart rate early.
                </li>
                <li>
                  <strong>Full operating theatre standby, 24/7:</strong> If
                  labour needs emergency intervention, the team is ready to act
                  immediately.
                </li>
                <li>
                  <strong>Instrumental delivery when needed:</strong> Vacuum or
                  forceps may be used only if required for your baby&apos;s
                  safety.
                </li>
                <li>
                  <strong>Careful perineal care:</strong> Episiotomy is not
                  routine. If it is needed, immediate and precise repair is
                  done.
                </li>
                <li>
                  <strong>Advanced ultrasound:</strong> The Voluson E22 3D/4D
                  ultrasound machine supports detailed growth and wellbeing
                  scans during pregnancy.
                </li>
                <li>
                  <strong>Clear consent:</strong> You will always understand
                  the benefits, limits and possible side effects before any
                  procedure.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Benefits of Painless Delivery
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Less pain and anxiety:</strong> Many mothers feel
                  calmer and more confident during labour.
                </li>
                <li>
                  <strong>Less exhaustion:</strong> Rest between contractions
                  helps you keep energy for pushing.
                </li>
                <li>
                  <strong>Positive memory of birth:</strong> A comfortable
                  labour often leaves mothers feeling empowered rather than
                  frightened.
                </li>
                <li>
                  <strong>Better control:</strong> Being awake and alert means
                  you can respond to instructions and share the first moments
                  with your baby.
                </li>
                <li>
                  <strong>Helpful in long labours:</strong> Pain relief can
                  make prolonged labour far easier to manage.
                </li>
                <li>
                  <strong>Support for blood pressure:</strong> In some women
                  with high blood pressure, controlled pain can help the team
                  manage labour more smoothly. This is always a medical
                  decision.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Who Can Opt for Painless Delivery?
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  Most healthy women with a low-risk pregnancy are suitable
                  candidates.
                </li>
                <li>
                  Women with mild medical conditions may also qualify after
                  evaluation.
                </li>
                <li>
                  It may need to be avoided or modified in cases of certain
                  bleeding disorders, active infection at the injection site,
                  specific spine problems or allergy to anaesthetic medicines.
                </li>
                <li>
                  Dr. Priyanka and the anaesthesia team decide this after
                  examining you and reviewing your reports.
                </li>
                <li>
                  If a caesarean becomes safer for you or your baby, we explain
                  the reason openly and prepare you calmly.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Antenatal Preparation for a Smooth Normal Delivery
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Regular check-ups:</strong> Attend every scheduled
                  visit so blood pressure, weight and growth can be tracked.
                  See our{" "}
                  <Link
                    href="/services/antenatal-services"
                    className="text-green-800 underline"
                  >
                    Antenatal Services
                  </Link>
                  .
                </li>
                <li>
                  <strong>Planned scans:</strong> Trimester-wise ultrasounds
                  check your baby&apos;s growth, position and fluid levels.
                </li>
                <li>
                  <strong>Balanced nutrition:</strong> Eat iron, calcium and
                  protein-rich foods and stay hydrated.
                </li>
                <li>
                  <strong>Safe exercise:</strong> Light walking, prenatal yoga
                  and breathing practice help build stamina, if your doctor
                  approves.
                </li>
                <li>
                  <strong>Birth preparation talk:</strong> Ask about labour
                  stages, warning signs and pain relief well before your due
                  date.
                </li>
                <li>
                  <strong>Hospital bag:</strong> Keep documents, reports, baby
                  clothes and essentials ready by 36 weeks.
                </li>
                <li>
                  <strong>Mental wellbeing:</strong> Share your fears openly.
                  Support from family and your doctor lowers stress.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Consult Us or Come to the Hospital?
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Regular painful contractions every 5 to 10 minutes.</li>
                <li>Breaking of the water bag (leaking fluid).</li>
                <li>
                  Vaginal bleeding or a &quot;show&quot; in late pregnancy.
                </li>
                <li>Reduced baby movements.</li>
                <li>Reaching 40 weeks without labour starting.</li>
                <li>
                  Severe headache, blurred vision, swelling or high blood
                  pressure readings.
                </li>
              </ul>

              <p className="mt-4 text-gray-700">
                Do not wait or self-medicate if you are worried. Call us
                immediately.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Postnatal Care After a Painless Delivery
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Early recovery:</strong> Most women with a normal
                  delivery are able to walk and feed their baby soon after
                  birth. Your team will guide you on timing.
                </li>
                <li>
                  <strong>Breastfeeding help:</strong> Skin-to-skin contact and
                  latching support begin in the first hour.
                </li>
                <li>
                  <strong>Pelvic floor care:</strong> Guidance on gentle
                  exercises supports recovery and long-term pelvic health.
                </li>
                <li>
                  <strong>Wound and stitch care:</strong> If stitches were
                  needed, you receive clear hygiene instructions.
                </li>
                <li>
                  <strong>Newborn care:</strong> Our paediatric services cover
                  vaccinations and newborn check-ups. See{" "}
                  <Link
                    href="/services/paediatrics"
                    className="text-green-800 underline"
                  >
                    Paediatric Care
                  </Link>
                  .
                </li>
                <li>
                  <strong>Follow-up visits:</strong> We monitor bleeding, mood,
                  nutrition and contraception planning.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Possible Side Effects: Honest Information
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Temporary low blood pressure:</strong> This is
                  monitored closely and treated quickly if it occurs.
                </li>
                <li>
                  <strong>Itching or mild nausea:</strong> These can happen and
                  are usually short-lived.
                </li>
                <li>
                  <strong>Numbness or heavy legs:</strong> This is expected and
                  fades after the medicine is stopped.
                </li>
                <li>
                  <strong>Slight fever or shivering:</strong> It occurs in some
                  women and is managed by the team.
                </li>
                <li>
                  <strong>Headache after the procedure:</strong> This is
                  uncommon, but if it occurs it can be treated.
                </li>
                <li>
                  <strong>Patchy relief:</strong> In some cases pain relief is
                  uneven, and the doctor adjusts the medicine or position.
                </li>
                <li>
                  <strong>Rare complications:</strong> Serious problems are
                  rare, and we explain them during consent. Ask us anything
                  before deciding.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Painless Delivery: Myths vs Facts
              </h2>

              <div className="space-y-5">
                <div>
                  <p className="font-semibold text-red-700">
                    Myth: Epidural causes permanent back pain.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> Studies do not show that epidurals
                    cause long-term back pain. Backache after birth is common
                    and is linked to pregnancy and posture.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: It harms the baby.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> When given properly and monitored,
                    it is considered safe for both mother and baby.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: You cannot push with an epidural.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> You are awake and guided to push.
                    Doctors adjust the dose so that you can take part.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: Painless delivery means a caesarean.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> It is a vaginal delivery. A
                    caesarean is done only for medical reasons.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: It is only for rich or &quot;weak&quot; women.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> Pain relief is a medical choice that
                    any suitable woman may make. It has nothing to do with
                    strength.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: It is too late once labour pain begins.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> It is usually offered during
                    established labour, so you can still decide when pain
                    starts.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                High-Risk Pregnancy and Delivery Planning
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  Women with conditions such as high blood pressure,
                  gestational diabetes, thyroid problems or a previous
                  caesarean need extra planning.
                </li>
                <li>
                  Dr. Priyanka&apos;s experience in high-risk pregnancy care
                  helps decide the safest route of delivery.
                </li>
                <li>Closer scans and more frequent visits may be advised.</li>
                <li>
                  Delivery timing and place are planned early so there are no
                  last-minute surprises.
                </li>
                <li>
                  Your family is kept informed about what to expect and when to
                  come to the hospital.
                </li>
                <li>
                  Pain relief may still be possible in many high-risk
                  situations, depending on your condition.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Making a Birth Plan with Your Doctor
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Discuss your preferences:</strong> Talk about pain
                  relief, movement in labour and who you want with you.
                </li>
                <li>
                  <strong>Ask about flexibility:</strong> A birth plan is a
                  guide. Your baby&apos;s safety always comes first if things
                  change.
                </li>
                <li>
                  <strong>Skin-to-skin contact:</strong> Request immediate
                  bonding and early breastfeeding.
                </li>
                <li>
                  <strong>Cord and newborn care:</strong> Ask about the routine
                  followed for your baby right after birth.
                </li>
                <li>
                  <strong>Emergency preferences:</strong> Understand what
                  happens if a caesarean or an instrumental delivery is needed.
                </li>
                <li>
                  <strong>Write it down:</strong> A short list helps you and
                  your family stay on the same page.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                The Role of Your Partner and Family
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Emotional support:</strong> A calm, encouraging
                  partner can make labour less stressful.
                </li>
                <li>
                  <strong>Understanding the plan:</strong> Attend a few
                  antenatal visits so you know what to expect.
                </li>
                <li>
                  <strong>Paperwork and logistics:</strong> Keep reports, ID
                  proofs and contact numbers ready.
                </li>
                <li>
                  <strong>Respect her choices:</strong> Support her decision
                  about pain relief without pressure.
                </li>
                <li>
                  <strong>After the birth:</strong> Share night feeds,
                  household work and baby care so she can recover.
                </li>
                <li>
                  <strong>Watch her mood:</strong> Tell the doctor if she seems
                  very low, anxious or unable to sleep after delivery.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Choose the Right Painless Delivery Doctor
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Check qualifications:</strong> Look for recognised
                  obstetric training and relevant experience.
                </li>
                <li>
                  <strong>Ask about emergency readiness:</strong> Make sure an
                  operating theatre and team are available at all times.
                </li>
                <li>
                  <strong>Review monitoring facilities:</strong> Continuous
                  fetal monitoring is an important safety feature.
                </li>
                <li>
                  <strong>Look for clear communication:</strong> A good doctor
                  explains options without pressure.
                </li>
                <li>
                  <strong>Ask about normal delivery approach:</strong> Choose a
                  doctor who supports natural birth where it is safe.
                </li>
                <li>
                  <strong>Read patient feedback:</strong> Real experiences give
                  you a sense of care and attitude.
                </li>
                <li>
                  <strong>Consider access:</strong> Being reasonably close to
                  the hospital matters when labour begins.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Serving Families from Civil Lines and Nearby Areas
              </h2>

              <p className="mb-4 text-gray-700">
                Many expecting mothers from Civil Lines, Moradabad choose Dr.
                Priyanka Gynaec for compassionate, evidence-based delivery
                care.
              </p>

              <p className="mb-4 text-gray-700">
                We also welcome patients from Gandhi Nagar, Katghar, Lajpat
                Nagar, Delhi Road, Mandi Chowk and other parts of Moradabad.
              </p>

              <p className="mb-4 text-gray-700">
                Clinic address: A2, near Old Roadways, Gandhi Nagar, Moradabad,
                Uttar Pradesh, 244001.
              </p>

              <p className="mb-4 text-gray-700">
                Appointments: Call +91 90797 65578 or WhatsApp +91 89796 70705.
              </p>

              <p className="mb-4 text-gray-700">
                Early booking in the first trimester lets us plan your
                pregnancy and delivery journey properly.
              </p>

              <p className="mb-4 text-gray-700">
                Learn more on our{" "}
                <Link
                  href="/services/pregnancy-birthing"
                  className="text-green-800 underline"
                >
                  Pregnancy &amp; Birthing Care
                </Link>{" "}
                and{" "}
                <Link
                  href="/services/normal-delivery"
                  className="text-green-800 underline"
                >
                  Normal Delivery
                </Link>{" "}
                pages.
              </p>

              <p className="text-gray-700">
                Families trust us through word of mouth, as mothers recommend
                us to daughters and friends.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Consultation Today
              </h2>

              <p className="mb-4 text-gray-700">
                Your birth experience matters. Let us help you prepare with
                confidence, comfort and expert care.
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
                        A2, near Old Roadways, Gandhi Nagar, Moradabad, UP
                        244001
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
                Frequently Asked Questions (FAQs)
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
                    <p className="font-semibold">Medical note</p>
                    <p className="text-sm text-gray-600">
                      Pain relief options depend on individual evaluation.
                      Please consult your doctor for personal advice.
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