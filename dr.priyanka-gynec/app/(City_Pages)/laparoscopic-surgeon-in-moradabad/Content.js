// components/LaparoscopicSurgeonInMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function LaparoscopicSurgeonInMoradabad() {
  const faqs = [
    {
      q: "What is laparoscopic surgery?",
      a: "Surgery through small cuts using a camera and fine instruments.",
    },
    {
      q: "Which surgeries do you perform?",
      a: "Cystectomy, myomectomy, hysterectomy, endometriosis excision, prolapse repair and sterilization.",
    },
    {
      q: "Is laparoscopic surgery painful?",
      a: "Usually less painful than open surgery, with medicines for comfort.",
    },
    {
      q: "How soon can I resume work?",
      a: "It depends on the surgery, and your doctor will advise you.",
    },
    {
      q: "Can fibroids be removed without removing the uterus?",
      a: "Yes, in many cases through laparoscopic myomectomy.",
    },
    {
      q: "Will surgery affect my fertility?",
      a: "Fertility-preserving techniques are used, and risks are discussed beforehand.",
    },
    {
      q: "Do you do gallbladder or hernia surgery?",
      a: "No. Our work is gynaecological laparoscopic surgery.",
    },
    {
      q: "How do I book a consultation?",
      a: "Call +91 90797 65578 or WhatsApp +91 89796 70705.",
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
                Laparoscopic Surgeon in Moradabad – Precise, Minimally Invasive Gynaecological Surgery by Dr. Priyanka Pachauri
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                Advanced Keyhole Surgery for Women, Done with Skill and Care
              </h2>

              <p className="mb-4 text-gray-700">
                Hearing the word “surgery” is never easy. Many women delay treatment for fibroids, cysts, heavy bleeding or pain because they fear a large cut, a long hospital stay and a difficult recovery.
              </p>

              <p className="mb-4 text-gray-700">
                Laparoscopic (keyhole) surgery changes that experience for many women. Instead of one large incision, the surgeon works through a few small cuts using a camera and fine instruments.
              </p>

              <p className="mb-4 text-gray-700">
                If you are looking for a laparoscopic surgeon in Moradabad for a gynaecological problem, Dr. Priyanka Pachauri offers advanced 3D laparoscopic surgery with a strong focus on safety, explanation and recovery.
              </p>

              <p className="mb-4 text-gray-700">
                Her work is in gynaecological laparoscopy: uterus, ovaries, tubes and pelvic conditions. She does not claim to perform general surgery procedures such as gallbladder or hernia surgery.
              </p>

              <p className="text-gray-700">
                Our philosophy is Her Health First: surgery is advised only when it is truly needed, and every option is explained before you decide.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Meet Your Laparoscopic Surgeon
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Education: MBBS from Gajra Raja Medical College, Gwalior, and MS in Obstetrics & Gynaecology from Sardar Patel Medical College, Bikaner.</li>
                <li>Surgical fellowships: Fellowship in Minimal Access Surgery (FMAS) and Fellowship in Laparoscopic Surgery, plus an Advanced Fellowship in Infertility.</li>
                <li>Experience: Over 14 years of clinical practice, with skills in both obstetrics and advanced gynaecological surgery.</li>
                <li>Practice: Co-Founder and Consultant at Shree Advanced Urogynae Clinic, Moradabad, and Consultant Gynaecologist at Ujala Cygnus BrightStar Hospital, New Moradabad.</li>
                <li>Why it matters: A surgeon who is also a full gynaecologist understands your symptoms, hormones, fertility goals and long-term health, not just the operation.</li>
                <li>Patient-first manner: Calm, clear communication and respect for your questions, fears and preferences.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Is Laparoscopic Surgery?
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>A small cut is made near the navel, and the abdomen is gently filled with gas to create working space.</li>
                <li>A thin camera (laparoscope) sends a magnified view to a monitor, so the surgeon can see the pelvic organs clearly.</li>
                <li>Two or three more tiny cuts allow fine instruments to be used for cutting, removing or repairing tissue.</li>
                <li>3D laparoscopy adds depth perception, which helps with precise movements and delicate suturing.</li>
                <li>At the end, the gas is released and the small cuts are closed.</li>
              </ul>

              <p className="text-gray-700">
                Not every condition can be treated this way, so your doctor decides after examination and investigations.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Benefits of Laparoscopic Surgery
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Smaller cuts: Usually much smaller scars than traditional open surgery.</li>
                <li>Less pain: Many women need fewer painkillers after surgery.</li>
                <li>Less blood loss: The magnified view supports careful control of bleeding.</li>
                <li>Shorter hospital stay: Many women go home sooner, depending on the procedure and their condition.</li>
                <li>Faster return to routine: Walking and daily activities usually resume earlier than after open surgery.</li>
                <li>Lower wound problems: Small incisions generally mean a lower chance of wound infection and hernia.</li>
              </ul>

              <p className="text-gray-700">
                Benefits vary from person to person and depend on the surgery and your overall health.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Gynaecological Conditions Treated by Laparoscopy
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Uterine fibroids causing heavy bleeding, pain, pressure or infertility.</li>
                <li>Ovarian cysts, including dermoid cysts and endometriomas (chocolate cysts).</li>
                <li>Endometriosis and pelvic adhesions causing chronic pelvic pain or infertility.</li>
                <li>Adenomyosis and abnormal uterine bleeding that does not respond to medicines.</li>
                <li>Uterine and vaginal vault prolapse.</li>
                <li>Blocked tubes or tubal disease in selected cases.</li>
                <li>Chronic pelvic pain needing diagnosis.</li>
                <li>Permanent family planning (tubal sterilization).</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Our Laparoscopic Procedures in Detail
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">Laparoscopic Ovarian Cystectomy</h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>What it is: Removal of the cyst while preserving as much healthy ovarian tissue as possible.</li>
                <li>Who may need it: Women with large, persistent, painful or suspicious cysts, dermoid cysts or endometriomas.</li>
                <li>Fertility focus: The ovary is handled gently to protect egg reserve, which is especially important for young women.</li>
                <li>Tissue testing: The removed tissue is sent for histopathology to confirm the diagnosis.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">Laparoscopic Myomectomy (Fibroid Removal)</h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>What it is: Removal of fibroids while keeping the uterus.</li>
                <li>Who may need it: Women with troublesome fibroids who want to preserve fertility or avoid losing the uterus.</li>
                <li>Careful repair: The uterine wall is repaired with layered suturing to support healing and future pregnancy, and your doctor will advise on the timing of pregnancy.</li>
                <li>Suitability: Depends on the number, size and location of the fibroids.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">Total Laparoscopic Hysterectomy (TLH)</h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>What it is: Removal of the uterus (and sometimes the cervix and other structures) through keyhole incisions for benign conditions.</li>
                <li>When it is considered: Heavy bleeding, large fibroids, adenomyosis or pain not controlled with other treatments, usually after the family is complete.</li>
                <li>Ovaries: Whether they are kept or removed is decided carefully, based on your age, risk and preference.</li>
                <li>Counselling: We discuss alternatives first, because hysterectomy is permanent and is never the only answer for many women.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">Endometriosis Excision</h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>What it is: Removal of endometriosis deposits, chocolate cysts and adhesions.</li>
                <li>Goal: Relief from pain and improved chance of conception, where fertility is desired.</li>
                <li>Why it needs skill: Endometriosis can involve delicate structures, so 3D vision and experience matter.</li>
                <li>Follow-up: Medical treatment may be advised afterwards to reduce recurrence.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">Laparoscopic Sacrocolpopexy and Sacrohysteropexy</h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>What they are: Repair of uterine or vaginal vault prolapse by supporting the pelvic organs with a mesh attached to a strong ligament.</li>
                <li>Uterus-sparing option: Sacrohysteropexy preserves the uterus in suitable women.</li>
                <li>Aim: To relieve heaviness, bulge and bladder or bowel symptoms and restore comfort.</li>
                <li>Assessment: Not every prolapse needs surgery, and lifestyle and pelvic floor therapy are discussed first where appropriate.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">Laparoscopic Sterilization</h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>What it is: Permanent birth control by blocking the fallopian tubes.</li>
                <li>Setting: Usually a short day-care procedure.</li>
                <li>Counselling: It is meant to be permanent, so we discuss reversible alternatives first.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">Hysteroscopy and Polypectomy</h3>
              <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                <li>Diagnostic hysteroscopy: A thin camera passed through the cervix to look inside the uterus, with no abdominal cuts.</li>
                <li>Hysteroscopic polypectomy: Removal of polyps, often as day care, with tissue sent for testing.</li>
                <li>Uses: Abnormal bleeding, suspected polyps, adhesions, uterine septum and unexplained infertility.</li>
              </ul>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">Laparoscopy for Infertility</h3>
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Laparoscopy can diagnose hidden causes such as endometriosis, adhesions or tubal disease when other tests are unclear.</li>
                <li>It can treat fibroids, cysts, adhesions and some tubal problems at the same time.</li>
                <li>Treating these problems may allow natural conception or improve the outcome of IUI or IVF.</li>
                <li>Because Dr. Priyanka is also an infertility specialist, your surgery and fertility plan can be coordinated.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Laparoscopic vs Open Surgery: How Is the Decision Made?
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Laparoscopy is often preferred when the condition is suitable, because recovery is usually quicker and scars are smaller.</li>
                <li>Open surgery may be safer in some situations, such as very large masses, suspected cancer, severe adhesions or certain medical conditions.</li>
                <li>Conversion: Sometimes a laparoscopic operation needs to be changed to open surgery for safety. This is a safety decision, not a failure, and it is discussed with you beforehand.</li>
              </ul>

              <p className="text-gray-700">
                The goal is always the safest, most effective operation for you.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Your Surgical Journey: Step by Step
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>
                  <strong>Step 1, consultation:</strong> Detailed history, examination and explanation of whether you need surgery at all.
                </li>
                <li>
                  <strong>Step 2, investigations:</strong> Ultrasound, blood tests and, when needed, other scans or hysteroscopy, plus a pre-anaesthesia check.
                </li>
                <li>
                  <strong>Step 3, planning and consent:</strong> Benefits, risks, alternatives and expected recovery are discussed in simple language.
                </li>
                <li>
                  <strong>Step 4, surgery:</strong> Performed under anaesthesia by an experienced team.
                </li>
                <li>
                  <strong>Step 5, recovery:</strong> Monitoring, pain relief, early walking and clear discharge instructions.
                </li>
                <li>
                  <strong>Step 6, follow-up:</strong> Review of your wounds, tissue reports and long-term plan.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Risks and Honest Counselling
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>All surgery carries some risk, including bleeding, infection, injury to nearby organs, anaesthesia-related problems and the need to convert to open surgery.</li>
                <li>Your individual risk depends on your health, previous surgeries and the complexity of the problem.</li>
                <li>We explain these risks clearly and answer your questions before you consent.</li>
                <li>You are always free to ask for time, a second opinion or a non-surgical option.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask Your Laparoscopic Surgeon
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Is surgery truly necessary, and what are the non-surgical options?</li>
                <li>What are the benefits and risks in my case?</li>
                <li>Will my ovaries, uterus and fertility be preserved?</li>
                <li>How long will I stay in hospital, and when can I return to work?</li>
                <li>What happens if keyhole surgery needs to be changed to open surgery?</li>
                <li>What follow-up will I need?</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Recovery After Laparoscopic Surgery
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Mild shoulder or abdominal discomfort from the gas is common for a day or two.</li>
                <li>Walk early as advised, stay hydrated and eat light, balanced meals.</li>
                <li>Keep the small wounds clean and dry and follow your discharge instructions.</li>
                <li>Avoid heavy lifting and strenuous activity until your doctor permits.</li>
                <li>Contact your doctor if you have fever, worsening pain, heavy bleeding, wound discharge or vomiting.</li>
              </ul>

              <p className="text-gray-700">
                Recovery time depends on the procedure, so your doctor will give you a personal plan.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Surgical Consultation Today
              </h2>

              <p className="mb-4 text-gray-700">
                Get clear answers about your diagnosis and your options from a surgeon who listens, explains and stays with you through recovery.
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
                Call +91 90797 65578 or send a WhatsApp message to +91 89796 70705 to request a surgical consultation.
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