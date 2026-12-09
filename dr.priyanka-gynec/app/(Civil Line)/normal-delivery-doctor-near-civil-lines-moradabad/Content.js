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

export default function NormalDeliveryDoctorCivilLines() {
  const faqs = [
    {
      q: "Is normal delivery safe?",
      a: "For many healthy pregnancies, normal delivery is safe, and the team monitors you and the baby throughout. If any concern arises, the doctor will explain the next steps.",
    },
    {
      q: "How do I know if I can have a normal delivery?",
      a: "Your doctor decides after assessing your health, the babys position and size, the placenta and your history during antenatal visits.",
    },
    {
      q: "When will I need a caesarean instead?",
      a: "A caesarean may be advised when it is safer for mother or baby, for example because of the babys position, placenta problems, a serious maternal condition or signs of distress during labour.",
    },
    {
      q: "Can I have a normal delivery after a previous caesarean?",
      a: "Some women can, depending on their case. Please discuss this early in pregnancy with the doctor.",
    },
    {
      q: "What should I carry to the hospital?",
      a: "Documents, antenatal reports, clothes for mother and baby, toiletries, snacks and your doctors contact details.",
    },
    {
      q: "Is pain relief available?",
      a: "Options depend on the facility and your situation. Please discuss and confirm them with the clinic before labour.",
    },
    {
      q: "How soon can I resume normal activities after delivery?",
      a: "Recovery varies. Your doctor will guide you on rest, activity and follow-up.",
    },
    {
      q: "How do I book an appointment?",
      a: "Call +91 90797 65578 or message on WhatsApp at +91 89796 70705.",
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
                Normal Delivery Doctor near Civil Lines, Moradabad: Supportive
                Care from Pregnancy to Birth
              </h1>

              <p className="mb-4 font-serif text-xl text-green-800">
                Dr. Priyanka Pachauri - Your Health, Her Priority
              </p>

              <p className="mb-4 text-gray-700">
                Choosing who will care for you during pregnancy and childbirth
                is one of the most important decisions you will make. If you
                are searching for a normal delivery doctor near Civil Lines,
                Moradabad, you are probably looking for more than a name.
              </p>

              <p className="mb-4 text-gray-700">
                You want a doctor who listens, explains each step, respects
                your wishes where it is safe to do so and stays calm and clear
                when things need to change.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri offers pregnancy care, antenatal
                services, normal delivery support and care for pregnancies that
                need closer monitoring. The aim is to support a safe journey
                for both mother and baby, with a preference for normal vaginal
                birth when it is safe, and honest guidance when another route
                is better.
              </p>

              <p className="mb-4 text-gray-700">
                📞 Book an appointment: +91 90797 65578 | 📍 A2, near Old
                Roadways, Gandhi Nagar, Civil Lines, Moradabad
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Is Normal Delivery?
              </h2>

              <p className="mb-4 text-gray-700">
                Normal delivery, also called vaginal delivery, is childbirth in
                which the baby is born through the birth canal without surgery.
                Labour begins on its own or is started with medical help when
                needed, contractions open the cervix, and the baby is born with
                the mothers pushing and the support of the medical team.
              </p>

              <p className="mb-4 text-gray-700">
                Normal delivery is often preferred when it is safe, because
                recovery is usually quicker and it avoids the risks of major
                abdominal surgery. But the safest route depends on each
                pregnancy. Sometimes a caesarean section is the better or
                necessary choice, and a good doctor will say so clearly,
                without pressure either way.
              </p>

              <p className="text-gray-700">
                The healthcare teams goal is not a particular type of birth. It
                is a healthy mother and a healthy baby.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Many Mothers Prefer Normal Delivery
              </h2>

              <p className="mb-4 text-gray-700">
                Many women and families hope for a normal delivery. Common
                reasons include:
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  Recovery is often quicker, so mothers may be able to walk and
                  care for the baby sooner
                </li>
                <li>A shorter hospital stay is common</li>
                <li>There is no abdominal surgery and no surgical scar</li>
                <li>Breastfeeding can often begin early</li>
                <li>There is a lower risk of certain surgical complications</li>
                <li>Future pregnancies may be simpler in some cases</li>
              </ul>

              <p className="mt-4 text-gray-700">
                These are general points, and individual experiences differ.
                Some women find labour long and tiring, and some need
                assistance or an emergency caesarean. Knowing both the benefits
                and the possible risks helps you make informed decisions.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Who May Be Suitable for Normal Delivery?
              </h2>

              <p className="mb-4 text-gray-700">
                Many healthy pregnancies can end in normal delivery, but
                suitability is decided by your doctor after assessment. Factors
                that are usually considered include:
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>The babys position, with the head down being typical</li>
                <li>The size of the baby and the mothers pelvis</li>
                <li>The position of the placenta</li>
                <li>
                  The mothers health, including blood pressure, diabetes and
                  other conditions
                </li>
                <li>Previous deliveries or surgeries</li>
                <li>The progress of labour and the babys heart rate</li>
                <li>Twins or other special circumstances</li>
              </ul>

              <p className="mt-4 text-gray-700">
                Situations where a caesarean may be advised include a placenta
                that blocks the birth canal, certain baby positions, serious
                maternal conditions, signs that the baby is in distress and
                labour that is not progressing safely. Your doctor will discuss
                your own situation during antenatal visits.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Our Pregnancy and Birthing Services
              </h2>

              <p className="mb-4 text-gray-700">
                The clinic offers care across the pregnancy journey.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Pre-pregnancy counselling
                  </h3>
                  <p className="text-gray-700">
                    Advice on health, folic acid, vaccinations and conditions
                    to review before conceiving.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Early pregnancy care
                  </h3>
                  <p className="text-gray-700">
                    Confirmation of pregnancy, first scan and guidance on diet
                    and daily life.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Antenatal services
                  </h3>
                  <p className="text-gray-700">
                    Regular check-ups, blood pressure and weight monitoring,
                    and screening tests at the right times.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Ultrasound scans
                  </h3>
                  <p className="text-gray-700">
                    Scans throughout pregnancy to check the babys growth and
                    well-being, including 3D and 4D ultrasound facilities.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    High-risk pregnancy care
                  </h3>
                  <p className="text-gray-700">
                    Closer monitoring for conditions such as diabetes, high
                    blood pressure, previous complications or multiple
                    pregnancy.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Normal delivery support
                  </h3>
                  <p className="text-gray-700">
                    Care that supports natural vaginal birth wherever it is
                    safe.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Birth planning
                  </h3>
                  <p className="text-gray-700">
                    A conversation about your wishes, the plan for labour and
                    the situations in which the plan may change.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Postnatal care
                  </h3>
                  <p className="text-gray-700">
                    Check-ups for mother and baby, recovery guidance and
                    feeding support.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Paediatric and newborn care
                  </h3>
                  <p className="text-gray-700">
                    Newborn check-ups, vaccinations and child consultations.
                  </p>
                </div>
              </div>

              <p className="mt-4 text-gray-700">
                Where and how delivery takes place, including hospital
                arrangements and emergency support, should be confirmed with
                the clinic when you book, so that you are clear about the plan
                well before your due date.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Antenatal Care: The Foundation of a Safe Birth
              </h2>

              <p className="mb-4 text-gray-700">
                Regular antenatal care is one of the best ways to prepare for a
                safe delivery.
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Early registration:</strong> Starting care in the
                  first trimester allows early advice and screening.
                </li>
                <li>
                  <strong>Regular visits:</strong> Typically more frequent as
                  pregnancy advances, as advised by your doctor.
                </li>
                <li>
                  <strong>Monitoring:</strong> Checking blood pressure, weight,
                  the babys growth and heartbeat.
                </li>
                <li>
                  <strong>Tests and scans:</strong> Blood tests, urine tests
                  and ultrasound at suitable stages.
                </li>
                <li>
                  <strong>Vaccinations:</strong> As recommended in pregnancy.
                </li>
                <li>
                  <strong>Supplements:</strong> Iron, calcium, folic acid and
                  other supplements as prescribed by your doctor, not
                  self-started.
                </li>
                <li>
                  <strong>Diet and activity:</strong> Practical advice on
                  healthy food, walking and gentle exercise, according to your
                  condition.
                </li>
                <li>
                  <strong>Warning signs:</strong> Clear guidance about symptoms
                  that need urgent attention.
                </li>
                <li>
                  <strong>Birth preparation:</strong> Discussion about labour,
                  pain relief options, birth companions and delivery planning.
                </li>
              </ul>

              <p className="mt-4 text-gray-700">
                Skipping antenatal visits can hide problems that are easy to
                manage when found early.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Go to the Hospital in Labour?
              </h2>

              <p className="mb-4 text-gray-700">
                Knowing the signs of labour helps you stay calm and act at the
                right time. Your doctor will give you personal instructions,
                but these are common signs.
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Regular contractions:</strong> Tightening that comes
                  at regular intervals, becomes stronger and closer together
                  and does not settle with rest or a change of position.
                </li>
                <li>
                  <strong>Water breaking:</strong> A gush or steady leak of
                  fluid from the vagina. Inform your doctor and go for
                  assessment promptly.
                </li>
                <li>
                  <strong>Show:</strong> A mucus-like or blood-tinged discharge
                  can appear days or hours before labour begins. It is not
                  always a sign to rush.
                </li>
                <li>
                  <strong>Backache and pressure:</strong> Persistent lower
                  backache or pelvic pressure may be part of early labour.
                </li>
                <li>
                  <strong>Reduced baby movements:</strong> Contact your doctor
                  immediately if you notice that the baby is moving much less
                  than usual.
                </li>
              </ul>

              <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-5">
                <h3 className="mb-3 font-semibold text-red-700">
                  Go to hospital or emergency care immediately if:
                </h3>

                <ul className="list-disc space-y-2 pl-5 text-gray-700">
                  <li>You have heavy vaginal bleeding</li>
                  <li>You have severe, constant abdominal pain</li>
                  <li>The babys movements reduce or stop</li>
                  <li>
                    You have a severe headache, blurred vision, sudden swelling
                    of the face or hands, or a seizure
                  </li>
                  <li>You have fever with pain or foul-smelling discharge</li>
                  <li>Labour pains start before 37 weeks</li>
                  <li>Your water breaks and the fluid is green or brown</li>
                  <li>You feel faint or very unwell</li>
                </ul>

                <p className="mt-4 text-gray-700">
                  Do not wait for an appointment in these situations. Plan your
                  transport in advance, keep your hospital bag ready and keep
                  your doctors number handy.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Understanding the Stages of Normal Delivery
              </h2>

              <p className="mb-4 text-gray-700">
                Labour is usually described in three stages, though every
                womans experience is different.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    First stage: contractions and cervical opening
                  </h3>
                  <p className="text-gray-700">
                    Contractions gradually open the cervix. Early labour can be
                    long, especially in a first pregnancy, and can often be
                    spent at home until your doctor advises you to come. Active
                    labour brings stronger, closer contractions.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Second stage: pushing and birth
                  </h3>
                  <p className="text-gray-700">
                    Once the cervix is fully open, you push with contractions
                    and the baby is born. The team guides you through each
                    step.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Third stage: delivery of the placenta
                  </h3>
                  <p className="text-gray-700">
                    After the baby is born, the placenta is delivered, and the
                    team checks for bleeding and examines you.
                  </p>
                </div>
              </div>

              <p className="mt-4 text-gray-700">
                Labour can take many hours, and the doctor and team monitor you
                and the baby throughout. If labour is not progressing or the
                baby shows signs of distress, they may suggest assistance or a
                caesarean section for safety.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Pain Relief and Comfort in Labour
              </h2>

              <p className="mb-4 text-gray-700">
                Labour is painful for most women, and there are many ways to
                cope.
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Non-medical methods:</strong> Breathing techniques,
                  changing positions, walking, massage, warm compress and a
                  supportive companion.
                </li>
                <li>
                  <strong>Medical options:</strong> Different pain-relief
                  methods may be available depending on the facility and your
                  situation, and your doctor can explain their benefits and
                  risks.
                </li>
                <li>
                  <strong>Planning ahead:</strong> Discuss your preferences
                  before labour and confirm what is available at the place of
                  delivery.
                </li>
                <li>
                  <strong>Flexibility:</strong> Plans may change during labour,
                  and what matters is the safety of you and your baby.
                </li>
              </ul>

              <p className="mt-4 text-gray-700">
                A calm environment, clear information and a supportive
                companion often make labour easier to bear.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Preparing for Your Delivery
              </h2>

              <p className="mb-4 text-gray-700">
                Good preparation lowers stress.
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  Learn about labour. Ask your doctor questions, and consider
                  attending antenatal classes.
                </li>
                <li>
                  Stay active as advised. Gentle exercise, walking and prenatal
                  yoga, if your doctor agrees.
                </li>
                <li>
                  Eat well. Balanced meals with enough protein, fruits,
                  vegetables and fluids.
                </li>
                <li>Rest. Sleep and rest help your body cope.</li>
                <li>
                  Choose a birth companion. A family member or friend who can
                  support you calmly.
                </li>
                <li>
                  Pack your hospital bag. Documents, reports, clothes for
                  mother and baby, toiletries and snacks.
                </li>
                <li>
                  Plan transport. Know the route and keep a reliable vehicle or
                  driver available, including at night.
                </li>
                <li>
                  Keep reports together. Antenatal records, scan reports and
                  blood group details should be easy to find.
                </li>
                <li>
                  Discuss your birth plan. Share your wishes for labour, pain
                  relief and the babys first hours.
                </li>
                <li>
                  Prepare at home. Arrange help for the early days after birth.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                After Delivery: Recovery and Postnatal Care
              </h2>

              <p className="mb-4 text-gray-700">
                Recovery begins as soon as the baby arrives.
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>First hours:</strong> Skin-to-skin contact with the
                  baby, early breastfeeding and monitoring of your bleeding and
                  blood pressure.
                </li>
                <li>
                  <strong>Hospital stay:</strong> Often shorter after normal
                  delivery, as advised by your doctor.
                </li>
                <li>
                  <strong>Bleeding:</strong> Vaginal bleeding after birth,
                  called lochia, is normal for some weeks and gradually
                  reduces.
                </li>
                <li>
                  <strong>Stitches:</strong> If you have stitches, your doctor
                  will explain how to keep the area clean and comfortable.
                </li>
                <li>
                  <strong>Rest and nutrition:</strong> Good food, fluids and
                  rest support healing.
                </li>
                <li>
                  <strong>Breastfeeding:</strong> Support from the team can
                  help with latch and feeding.
                </li>
                <li>
                  <strong>Emotional health:</strong> Mood changes are common,
                  and persistent sadness or anxiety should be discussed with a
                  doctor.
                </li>
                <li>
                  <strong>Follow-up visit:</strong> A postnatal check-up for
                  mother and baby, usually a few weeks after birth, as advised.
                </li>
                <li>
                  <strong>Family planning:</strong> A discussion about
                  contraception when you are ready.
                </li>
              </ul>

              <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-5">
                <h3 className="mb-2 font-semibold text-red-700">
                  Warning signs after delivery
                </h3>
                <p className="text-gray-700">
                  Very heavy bleeding, fever, severe pain, foul-smelling
                  discharge, severe headache or breathlessness need urgent
                  medical attention.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Newborn Care
              </h2>

              <p className="mb-4 text-gray-700">
                The clinic also offers paediatric consultations and newborn
                care.
              </p>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Basic care and check-up of the newborn</li>
                <li>Guidance on feeding, sleep, bathing and cord care</li>
                <li>Vaccination schedule</li>
                <li>Growth and development monitoring</li>
                <li>
                  Advice on common newborn concerns, such as jaundice and
                  feeding difficulties
                </li>
              </ul>

              <p className="mt-4 text-gray-700">
                Continuity of care for mother and baby makes follow-up simpler
                for families.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Clinic Location for Civil Lines and Nearby Areas
              </h2>

              <p className="mb-4 text-gray-700">
                If you live in or near Civil Lines, you can visit the clinic
                at:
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

              <p className="mt-4 text-gray-700">
                During pregnancy, it helps to know the route and travel time in
                advance, including at night and in rainy weather. Please call
                or message the clinic to confirm directions, timings and
                appointment availability.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Book an Appointment
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Step 1 - Call or message:</strong> Share your name,
                  how far along you are or your planning stage, and your main
                  concerns.
                </li>
                <li>
                  <strong>Step 2 - Choose a time:</strong> The team will tell
                  you available appointment times.
                </li>
                <li>
                  <strong>Step 3 - Prepare:</strong> Bring previous reports,
                  scans and a list of medicines and questions.
                </li>
                <li>
                  <strong>Step 4 - Meet the doctor:</strong> Discuss your
                  health, your wishes for birth and the plan for care.
                </li>
                <li>
                  <strong>Step 5 - Follow your plan:</strong> Attend regular
                  check-ups, scans and tests as advised.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Common Myths About Normal Delivery
              </h2>

              <div className="space-y-5">
                <div>
                  <p className="font-semibold text-red-700">
                    Myth: Normal delivery is possible for every woman.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> It is the preferred route when safe,
                    but some pregnancies need a caesarean for the safety of
                    mother or baby.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: A caesarean means failure.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> A caesarean is a safe, sometimes
                    life-saving option, and choosing it when needed is good
                    care.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: Pain relief is not allowed in normal delivery.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> Different options may be available,
                    and your doctor can explain what suits you.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: Eating special foods guarantees an easy delivery.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> Healthy eating helps, but no food
                    guarantees any type of birth.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: Staying in bed all day is safer.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> Gentle activity is usually encouraged
                    unless your doctor advises rest.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-red-700">
                    Myth: Once a caesarean, always a caesarean.
                  </p>
                  <p className="text-gray-700">
                    <strong>Fact:</strong> Some women can have a trial of
                    vaginal birth after a previous caesarean, depending on
                    their case, and this should be discussed with the doctor.
                  </p>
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