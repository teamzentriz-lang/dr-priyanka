// components/GynaecologistAppointmentMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function GynaecologistAppointmentMoradabad() {
  const faqs = [
    {
      q: "How can I book an appointment online?",
      a: "Use the Book Appointment button, or message us on WhatsApp at +91 89796 70705.",
    },
    {
      q: "Can I book by phone?",
      a: "Yes. Call +91 90797 65578.",
    },
    {
      q: "Where is the clinic?",
      a: "A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh 244001.",
    },
    {
      q: "What should I bring?",
      a: "Previous reports, prescriptions, scans and a list of your medicines.",
    },
    {
      q: "Can I book for pregnancy or fertility?",
      a: "Yes, for both, and for PCOS, periods, surgery and second opinions.",
    },
    {
      q: "Can couples book together?",
      a: "Yes, and we encourage it for fertility consultations.",
    },
    {
      q: "Is my information confidential?",
      a: "Yes. Your privacy is fully protected.",
    },
    {
      q: "Can I reschedule?",
      a: "Yes. Please contact us as early as possible.",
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
                Gynaecologist Moradabad Appointment Online – Book a Consultation with Dr. Priyanka Pachauri
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Booking Your Gynaecologist Appointment Should Be Easy
              </h2>

              <p className="mb-4 text-gray-700">
                Many women postpone a gynaecology visit because of busy schedules, hesitation or uncertainty about where to start. A simple, private way to book makes it easier to take that first step.
              </p>

              <p className="mb-4 text-gray-700">
                If you are searching for a gynaecologist appointment online in Moradabad, you can request a consultation with Dr. Priyanka Pachauri through the website, WhatsApp or a phone call, at a time that suits you.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka is a Consultant Obstetrician, Gynaecologist and Infertility Specialist who cares for women at every stage of life.
              </p>

              <p className="mb-4 text-gray-700">
                Our philosophy is Her Health First: your time, privacy and comfort matter, from the first message to your follow-up visit.
              </p>

              <p className="text-gray-700">
                This page explains how to book, what to prepare and what to expect, so that you arrive confident and ready.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Ways to Book Your Appointment
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Online request:</strong> Use the Book Appointment button on this page to send your name, phone number and a short note about your concern.
                </li>
                <li>
                  <strong>WhatsApp:</strong> Message us on +91 89796 70705 to ask about available times and share your concern privately.
                </li>
                <li>
                  <strong>Phone call:</strong> Call +91 90797 65578 to speak to our team and confirm a slot.
                </li>
                <li>
                  <strong>Email:</strong> You can also write to drpriyankagynaec@gmail.com with your query.
                </li>
              </ul>

              <p className="text-gray-700">
                Our team will confirm your appointment time and tell you which reports to bring.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Step-by-Step: How to Book Online
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Step 1, tell us your concern:</strong> Mention the reason for your visit in a line or two, such as pregnancy checkup, PCOS, periods, fertility, fibroid or second opinion. You only need to share what you are comfortable with.
                </li>
                <li>
                  <strong>Step 2, choose your preferred time:</strong> Share the days and times that suit you, and we will suggest the best available option.
                </li>
                <li>
                  <strong>Step 3, receive confirmation:</strong> Our team confirms your appointment by call or WhatsApp.
                </li>
                <li>
                  <strong>Step 4, prepare your reports:</strong> We will tell you which previous reports and scans to carry.
                </li>
                <li>
                  <strong>Step 5, visit the clinic:</strong> Come to A2, near Old Roadways, Gandhi Nagar, Moradabad and meet the doctor.
                </li>
              </ul>

              <p className="text-gray-700">
                Need to reschedule? Please contact us as early as possible, and we will help you find another suitable time.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Book Your Appointment in Advance?
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Less waiting: A confirmed time reduces your time in the waiting area.</li>
                <li>Unhurried consultation: Appointments help us give you the attention you deserve.</li>
                <li>Better preparation: We can tell you about tests or fasting, if needed, before you arrive.</li>
                <li>Privacy: Booking by message or call lets you share your concern discreetly.</li>
                <li>Continuity: Your details and history are ready when you arrive, so follow-up is smoother.</li>
                <li>Convenience for families: You can plan work, travel and childcare around your visit.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Who Is Dr. Priyanka Pachauri?
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Education: MBBS from Gajra Raja Medical College, Gwalior, and MS in Obstetrics & Gynaecology from Sardar Patel Medical College, Bikaner.</li>
                <li>Advanced training: Fellowship in Minimal Access Surgery (FMAS), Fellowship in Laparoscopic Surgery and Advanced Fellowship in Infertility.</li>
                <li>Experience: More than 14 years of clinical practice.</li>
                <li>Practice: Co-Founder and Consultant at Shree Advanced Urogynae Clinic, Moradabad, and Consultant Gynaecologist at Ujala Cygnus BrightStar Hospital, New Moradabad.</li>
                <li>Approach: Calm, clear and respectful, with simple explanations and no pressure.</li>
                <li>For women’s comfort: As a woman doctor, she understands how personal these concerns can feel.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Which Appointment Should You Book?
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                General Gynaecology Consultation
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Irregular, missed, heavy or painful periods.</li>
                <li>White discharge, itching or infections.</li>
                <li>Pelvic pain, PCOS, fibroids, cysts or endometriosis concerns.</li>
                <li>Pap smear, contraception advice or a yearly women’s health checkup.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Pregnancy and Antenatal Appointment
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Pregnancy confirmation and early scan.</li>
                <li>Regular antenatal checkups, screening tests and scans.</li>
                <li>High-risk pregnancy follow-up.</li>
                <li>Birth planning, normal delivery counselling and postnatal care.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Fertility and IVF Consultation
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Evaluation after 12 months of trying (6 months if the woman is 35 or older).</li>
                <li>PCOS, irregular ovulation, endometriosis or tubal concerns.</li>
                <li>Semen analysis review and advice for the male partner.</li>
                <li>IUI, IVF and ICSI counselling, and second opinions after earlier treatment.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Surgery and Laparoscopy Consultation
              </h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Fibroids, ovarian cysts, endometriosis, heavy bleeding or prolapse.</li>
                <li>Advice on whether surgery is needed and which options are suitable.</li>
                <li>Second opinion before hysterectomy or another planned surgery.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Follow-Up Appointment
              </h3>
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Review of test reports and scans.</li>
                <li>Monitoring of treatment progress.</li>
                <li>Postnatal and post-surgery check-ups.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What to Prepare Before Your Visit
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Your history: Note the date of your last period, usual cycle length, previous pregnancies and any surgeries.</li>
                <li>Your reports: Bring earlier blood tests, ultrasound scans, prescriptions and discharge summaries.</li>
                <li>Your medicines: Carry a list of current tablets, injections and supplements, including herbal products.</li>
                <li>Your symptoms: Write down when they started, how often they occur and what makes them better or worse.</li>
                <li>Your questions: Make a short list so that nothing is forgotten in the consultation.</li>
                <li>For couples: If you are visiting for fertility, please try to come together, and carry your partner’s semen report if available.</li>
                <li>Comfort: Wear comfortable clothes and arrive a few minutes early.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Happens During Your Consultation
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>A welcome and a private conversation: Dr. Priyanka listens to your concern and your history without rushing you.</li>
                <li>Examination, if needed: Done gently and only after explaining what will happen and why.</li>
                <li>Tests and scans: Advised only when they will help to reach a diagnosis, with a clear reason given for each.</li>
                <li>Diagnosis in simple language: You will understand what is happening in your body.</li>
                <li>Treatment options: Medicines, lifestyle changes, procedures or surgery, with benefits and risks explained, so that you can decide with confidence.</li>
                <li>Next steps: A follow-up plan, prescriptions and instructions, so that you know exactly what to do.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Your Privacy and Comfort Come First
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Your personal details and medical information are kept confidential.</li>
                <li>Consultations and examinations take place in a private setting.</li>
                <li>You can bring a family member or friend if it makes you more comfortable.</li>
                <li>You may share as much or as little as you wish during online booking. The detailed discussion happens in person.</li>
                <li>Questions are welcome, and no concern is considered too small or too embarrassing.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Booking for Couples and Family Members
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Couples: Book a joint appointment for fertility or pregnancy planning, so both partners hear the same advice.</li>
                <li>Mothers and daughters: Teenage girls with period or puberty concerns are welcome to visit with a parent.</li>
                <li>Expecting families: Partners and family members are encouraged to attend key visits and learn about the birth plan.</li>
                <li>Booking for someone else: You may book on behalf of a relative, and please share her name and contact number so that we can confirm the time with her.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Visiting from Nearby Towns
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>We welcome women travelling from nearby towns and districts for specialist consultation.</li>
                <li>Please book in advance so that we can plan your time and tell you which tests can be arranged together.</li>
                <li>Share your previous reports over WhatsApp before the visit if it helps us prepare.</li>
                <li>Carry all original reports and scans on the day of the appointment.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When You Should Not Wait for an Appointment
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Very heavy vaginal bleeding.</li>
                <li>Severe abdominal pain.</li>
                <li>Reduced or absent baby movements during pregnancy.</li>
                <li>Leaking of fluid, heavy bleeding, severe headache or blurred vision in pregnancy.</li>
                <li>High fever after delivery or surgery.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Tips to Make the Most of Your Visit
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Be open and honest, because the more the doctor knows, the better she can help.</li>
                <li>Ask about alternatives, recovery time and what to expect from treatment.</li>
                <li>Take notes or ask for instructions in writing.</li>
                <li>Do not stop or start any medicine without advice.</li>
                <li>Keep your follow-up appointments, even when you start to feel better.</li>
                <li>Share any worries or side effects promptly, and do not wait for your next visit.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Appointment Today
              </h2>

              <p className="mb-4 text-gray-700">
                Your health should not wait. Book a consultation now and get clear answers from a doctor who listens.
              </p>

              <p className="mb-4 text-gray-700">Phone: +91 90797 65578</p>
              <p className="mb-4 text-gray-700">WhatsApp: +91 89796 70705</p>
              <p className="mb-4 text-gray-700">Email: drpriyankagynaec@gmail.com</p>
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
                      <a href="tel:+919079765578" className="hover:underline">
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
                Call +91 90797 65578 or send a WhatsApp message to +91 89796 70705 to request a consultation.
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