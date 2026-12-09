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

export default function HighRiskPregnancyDoctor() {
  const faqs = [
    {
      q: "How do I find a high risk pregnancy doctor near Civil Lines, Moradabad?",
      a: "You can consult Dr. Priyanka, who provides specialised monitoring and care for high risk pregnancies. Call the clinic or submit the enquiry form to book your appointment.",
    },
    {
      q: "What makes a pregnancy high risk?",
      a: "Factors include existing conditions like diabetes, high blood pressure or thyroid disease, problems during pregnancy, maternal age, twins, and a history of miscarriage or preterm birth.",
    },
    {
      q: "Does a high risk pregnancy always mean a complicated delivery?",
      a: "No. With proper monitoring and planning, many women with high risk pregnancies deliver safely. The aim of high risk care is to identify and manage problems early.",
    },
    {
      q: "When should I see a doctor if I think my pregnancy may be high risk?",
      a: "As early as possible, ideally as soon as you know you are pregnant, or even when you are planning pregnancy. Early evaluation gives the best chance to prevent complications.",
    },
    {
      q: "Will I need more visits and scans than other pregnant women?",
      a: "Usually yes. Your doctor decides the frequency based on your condition, so that any change can be noticed quickly.",
    },
    {
      q: "Can I have a normal delivery in a high risk pregnancy?",
      a: "This depends on your health, your babys condition and the specific risk involved. Dr. Priyanka discusses the safest option for you well before your due date.",
    },
    {
      q: "Can gestational diabetes or high blood pressure be controlled?",
      a: "In most cases, yes. With diet, lifestyle changes, regular monitoring and medication where necessary, these conditions can be managed effectively.",
    },
    {
      q: "Is it safe to continue my regular medicines during pregnancy?",
      a: "Some medicines are safe and some need adjustment. Please do not stop or change any medicine on your own. Consult your doctor first.",
    },
    {
      q: "Can I plan a pregnancy if I already have a health condition?",
      a: "Yes, and it is wise to consult before conceiving. Preconception counselling helps to bring your condition under control and prepare your body for a healthier pregnancy.",
    },
    {
      q: "What should I bring to my first appointment?",
      a: "Bring all previous reports, scans, prescriptions and details of your last period, along with any questions you have.",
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
                High Risk Pregnancy Doctor near Civil Lines, Moradabad: Expert,
                Compassionate Care for You and Your Baby
              </h1>

              <p className="mb-4 leading-8 text-gray-700">
                Hearing the words high risk pregnancy can be frightening.
                Questions rush in at once. Will my baby be safe? Will I be
                safe? What should I do now? If you are searching for a high
                risk pregnancy doctor near Civil Lines, Moradabad, you are
                already taking the most important step: seeking expert guidance
                early.
              </p>

              <p className="leading-8 text-gray-700">
                A high risk pregnancy does not mean something will go wrong. It
                means that you and your baby need closer attention, more
                frequent monitoring and a carefully planned approach. With the
                right doctor, timely tests and a clear care plan, many women
                with high risk pregnancies go on to deliver healthy babies. Dr.
                Priyanka provides attentive, personalised care for women who
                need that extra level of support, with calm explanations at
                every stage.
              </p>
            </section>

            {/* What Is High Risk Pregnancy */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                What Is a High Risk Pregnancy?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                A pregnancy is called high risk when the mother, the baby or
                both have a higher chance of complications than in a typical
                pregnancy. This can be because of a pre-existing health
                condition, a problem that develops during pregnancy, the
                mothers age, or a history of earlier pregnancy complications.
              </p>

              <p className="leading-8 text-gray-700">
                Being labelled high risk is not a judgement and it is not your
                fault. It is simply a signal that your pregnancy deserves
                specialised monitoring, so that any concern can be noticed and
                managed early.
              </p>
            </section>

            {/* Who May Need */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Who May Need a High Risk Pregnancy Doctor?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                You may benefit from consulting a high risk pregnancy
                specialist if any of the following apply to you.
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Medical Conditions Before Pregnancy
                  </h3>
                  <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                    <li>Diabetes</li>
                    <li>High blood pressure</li>
                    <li>Thyroid disorders</li>
                    <li>Heart, kidney or liver conditions</li>
                    <li>Asthma or other chronic illness</li>
                    <li>Autoimmune conditions</li>
                    <li>PCOS-related complications</li>
                    <li>Anaemia, including severe anaemia</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Conditions That Develop During Pregnancy
                  </h3>
                  <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                    <li>Gestational diabetes</li>
                    <li>
                      Pregnancy-induced high blood pressure or pre-eclampsia
                    </li>
                    <li>Low-lying placenta</li>
                    <li>Reduced or excess amniotic fluid</li>
                    <li>Poor growth of the baby</li>
                    <li>Bleeding during pregnancy</li>
                    <li>Risk of preterm labour</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Age and Pregnancy History
                  </h3>
                  <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                    <li>Pregnancy at a younger age, or after 35 years</li>
                    <li>Previous miscarriage or repeated pregnancy loss</li>
                    <li>Previous preterm delivery</li>
                    <li>Earlier caesarean section or uterine surgery</li>
                    <li>
                      History of stillbirth or complications in an earlier
                      pregnancy
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Special Circumstances
                  </h3>
                  <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                    <li>Twin or multiple pregnancy</li>
                    <li>Pregnancy after fertility treatment</li>
                    <li>Rh-negative blood group</li>
                    <li>Abnormality detected on a scan</li>
                    <li>
                      Significant weight issues, being underweight or
                      overweight
                    </li>
                  </ul>
                </div>
              </div>

              <p className="mt-4 leading-8 text-gray-700">
                If you are not sure whether your pregnancy is high risk, a
                consultation is the best way to find out. It is always better
                to ask early than to wait.
              </p>
            </section>

            {/* Why Choose */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Why Choose Dr. Priyanka for High Risk Pregnancy Care in
                Moradabad?
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                When your pregnancy needs extra attention, you want a doctor
                who is thorough, honest and reassuring. Women who consult Dr.
                Priyanka appreciate:
              </p>

              <ul className="list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>Careful risk assessment.</strong> Your medical
                  history, earlier pregnancies, test reports and current
                  symptoms are reviewed in detail to understand your individual
                  risk.
                </li>
                <li>
                  <strong>A personalised care plan.</strong> No two high risk
                  pregnancies are identical. Your schedule of visits, tests and
                  medicines is built around your needs.
                </li>
                <li>
                  <strong>Close and regular monitoring.</strong> Frequent
                  check-ups and timely scans help to track the health of both
                  mother and baby.
                </li>
                <li>
                  <strong>Clear and calm communication.</strong> Complex terms
                  are explained in simple language, so that you and your family
                  always know what is happening and why.
                </li>
                <li>
                  <strong>Support for the whole family.</strong> Your
                  questions, and those of your husband and family, are welcomed
                  and answered patiently.
                </li>
                <li>
                  <strong>Planning for a safe delivery.</strong> The mode,
                  timing and place of delivery are discussed well in advance,
                  so that there are no last-minute surprises.
                </li>
                <li>
                  <strong>Convenient access.</strong> The clinic is easy to
                  reach from Civil Lines, Moradabad and nearby localities,
                  which matters when frequent visits are needed.
                </li>
              </ul>
            </section>

            {/* Approach */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Our Approach to High Risk Pregnancy Management
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Good outcomes in high risk pregnancy come from preparation,
                monitoring and prompt action. Care at Dr. Priyankas clinic
                typically follows these steps.
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 1: Detailed Evaluation
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Your first consultation includes a complete discussion of
                    your health, previous pregnancies, family history,
                    medicines and symptoms. This helps to identify exactly what
                    makes your pregnancy high risk.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 2: Investigations and Scans
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Blood tests, urine tests and ultrasound examinations are
                    advised as required. These help to check the babys growth,
                    position and wellbeing, as well as your own health
                    parameters such as blood sugar, blood pressure and
                    haemoglobin.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 3: Personalised Treatment and Medication
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Medicines, supplements and treatment are prescribed with
                    great care, keeping the safety of both mother and baby in
                    mind. Please never start or stop any medicine during
                    pregnancy without medical advice.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 4: Regular Follow-Up
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Your visit schedule depends on your condition. Some women
                    need check-ups every few weeks, others more often as
                    pregnancy advances. Staying regular with follow-ups is one
                    of the most powerful things you can do for a safe pregnancy.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 5: Nutrition and Lifestyle Guidance
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Diet, rest, activity and daily habits are adjusted to your
                    condition. For example, women with gestational diabetes or
                    high blood pressure receive specific guidance on food,
                    monitoring and lifestyle.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 6: Delivery Planning
                  </h3>
                  <p className="leading-7 text-gray-700">
                    As your due date approaches, the best mode and timing of
                    delivery are discussed in advance, based on your health,
                    your babys condition and your preferences wherever possible.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Step 7: Postnatal Care
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Care does not end with delivery. Recovery, breastfeeding
                    guidance, blood sugar and blood pressure follow-up, and
                    emotional wellbeing are all important after a high risk
                    pregnancy.
                  </p>
                </div>
              </div>
            </section>

            {/* Conditions Managed */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Common High Risk Pregnancy Conditions We Manage
              </h2>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Gestational Diabetes
                  </h3>
                  <p className="leading-7 text-gray-700">
                    High blood sugar that first appears during pregnancy needs
                    timely attention. Through diet control, monitoring and
                    treatment when necessary, blood sugar can be kept in a safe
                    range, protecting the babys growth and reducing delivery
                    complications.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    High Blood Pressure and Pre-Eclampsia
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Raised blood pressure in pregnancy can affect the mothers
                    organs and the babys growth. Regular blood pressure checks,
                    urine tests and monitoring help to detect and manage these
                    conditions early.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Thyroid Problems in Pregnancy
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Both underactive and overactive thyroid can affect
                    pregnancy. Regular testing and proper dosage adjustments are
                    important for the babys development and the mothers health.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Anaemia in Pregnancy
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Low haemoglobin is common and can leave you tired and weak.
                    Iron-rich food, supplements and, when required, further
                    treatment help to improve levels before delivery.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Previous Miscarriage or Recurrent Pregnancy Loss
                  </h3>
                  <p className="leading-7 text-gray-700">
                    If you have experienced loss before, you may feel anxious in
                    a new pregnancy. Early evaluation, supportive care and close
                    monitoring can bring both medical and emotional reassurance.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Twin Pregnancy
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Carrying twins is a joy, and it also needs closer follow-up
                    of growth, weight gain and the risk of early delivery.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Low-Lying Placenta and Bleeding in Pregnancy
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Any bleeding during pregnancy should be evaluated promptly.
                    Scans help to understand the cause and guide the right plan
                    of care.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Preterm Labour Risk
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Where there is a risk of early delivery, timely advice,
                    monitoring and treatment can help to protect the baby.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-5">
                  <h3 className="mb-2 text-lg font-semibold text-[#74122E]">
                    Pregnancy After 35 or After Fertility Treatment
                  </h3>
                  <p className="leading-7 text-gray-700">
                    Many women conceive later in life or after treatment. With
                    careful monitoring, these pregnancies can progress safely
                    and happily.
                  </p>
                </div>
              </div>
            </section>

            {/* Warning Signs */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Warning Signs: When to Seek Medical Help Immediately
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Contact your doctor or reach the nearest hospital without delay
                if you notice:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Vaginal bleeding or leaking of fluid</li>
                <li>Severe or persistent abdominal pain</li>
                <li>
                  Severe headache, blurred vision or sudden swelling of the face
                  and hands
                </li>
                <li>Reduced or absent baby movements</li>
                <li>Regular painful contractions before your due date</li>
                <li>Fever with chills</li>
                <li>
                  Persistent vomiting with inability to keep fluids down
                </li>
                <li>Breathlessness or chest pain</li>
                <li>Fainting or extreme weakness</li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Do not wait for a scheduled appointment if you experience any of
                these symptoms.
              </p>
            </section>

            {/* Tips */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Tips for a Healthier High Risk Pregnancy
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Alongside medical care, your daily choices support a safer
                pregnancy:
              </p>

              <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
                <li>Attend every scheduled check-up and test</li>
                <li>Take prescribed medicines and supplements regularly</li>
                <li>Eat balanced, nutritious meals at regular times</li>
                <li>Drink adequate water</li>
                <li>Rest well and avoid unnecessary stress</li>
                <li>Monitor blood sugar or blood pressure as advised</li>
                <li>Avoid smoking, tobacco, alcohol and self-medication</li>
                <li>
                  Count and note your babys movements as advised by your doctor
                </li>
                <li>
                  Keep all your reports and prescriptions together and carry
                  them to each visit
                </li>
              </ul>

              <p className="mt-4 leading-8 text-gray-700">
                Dr. Priyanka offers practical guidance on these points during
                consultation.
              </p>
            </section>

            {/* Emotional Support */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Emotional Support During a High Risk Pregnancy
              </h2>

              <p className="leading-8 text-gray-700">
                Worry, fear and sleepless nights are very common when a
                pregnancy is called high risk. Your feelings are valid. An open
                conversation with your doctor often reduces anxiety, because
                understanding your condition and your plan puts you back in
                control. Share your concerns freely, and involve your family in
                your care. A calm, supported mother is good for the baby too.
              </p>
            </section>

            {/* Booking */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                How to Book a High Risk Pregnancy Consultation near Civil
                Lines, Moradabad
              </h2>

              <p className="mb-4 leading-8 text-gray-700">
                Booking an appointment is simple:
              </p>

              <ol className="list-decimal space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  Call the clinic or fill in the enquiry form on this page.
                </li>
                <li>
                  Share your name, month of pregnancy and a short note about
                  your concern.
                </li>
                <li>
                  Receive your appointment confirmation and visit at the
                  scheduled time.
                </li>
              </ol>

              <p className="mt-4 leading-8 text-gray-700">
                Please carry your previous reports, ultrasound scans, current
                prescriptions and the date of your last menstrual period.
              </p>

              <p className="mt-4 leading-8 text-gray-700">
                Call now to book your appointment with Dr. Priyanka. The
                earlier a high risk pregnancy is identified and monitored, the
                more options you have for a safe and healthy outcome.
              </p>
            </section>

            {/* Serving Area */}
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[#74122E]">
                Serving Expecting Mothers from Civil Lines and Across Moradabad
              </h2>

              <p className="leading-8 text-gray-700">
                Women from Civil Lines, Moradabad city and surrounding areas
                visit the clinic for pregnancy care and high risk pregnancy
                management. Whether this is your first pregnancy or your
                fourth, whether you have a known medical condition or just a
                worry you cannot shake, you will find an attentive, respectful
                ear and a clear plan.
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