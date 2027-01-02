// components/LaparoscopySpecialistMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function LaparoscopySpecialistMoradabad() {
  const faqs = [
    {
      q: "Who is a laparoscopy specialist?",
      a: "A surgeon trained to operate through small cuts using a camera.",
    },
    {
      q: "Do you treat fibroids and cysts by laparoscopy?",
      a: "Yes, in suitable cases.",
    },
    {
      q: "Is laparoscopy done under anaesthesia?",
      a: "Yes, usually general anaesthesia.",
    },
    {
      q: "Will I need to stay in hospital?",
      a: "It depends on the procedure, and your doctor will advise you.",
    },
    {
      q: "Can laparoscopy help infertility?",
      a: "It can find and treat some causes, such as adhesions or endometriosis.",
    },
    {
      q: "Can I get a second opinion?",
      a: "Yes. Please bring your previous reports.",
    },
    {
      q: "What is the difference between laparoscopy and hysteroscopy?",
      a: "Laparoscopy views the pelvis from outside, hysteroscopy views inside the uterus.",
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
                Laparoscopy Specialist Moradabad – Accurate Diagnosis and Gentle Keyhole Care by Dr. Priyanka Pachauri
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                When Pain, Bleeding or Delayed Pregnancy Needs a Closer Look
              </h2>

              <p className="mb-4 text-gray-700">
                Some women live for years with pelvic pain, very painful periods, heavy bleeding or unexplained infertility, and are told that all reports are normal. Others are advised surgery and are not sure whether they really need it.
              </p>

              <p className="mb-4 text-gray-700">
                A laparoscopy specialist in Moradabad can help in both situations, by finding the true cause through a camera-guided view and, when required, treating it during the same procedure.
              </p>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri is an Obstetrician and Gynaecologist with a Fellowship in Minimal Access Surgery (FMAS), a Fellowship in Laparoscopic Surgery and an Advanced Fellowship in Infertility.
              </p>

              <p className="mb-4 text-gray-700">
                Her focus is women’s (gynaecological) laparoscopy, for conditions of the uterus, ovaries, tubes and pelvis.
              </p>

              <p className="text-gray-700">
                Our philosophy is Her Health First: no surgery is advised without a clear reason, and you are always given the time to understand your options.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Who Is a Laparoscopy Specialist, and Why Does Experience Matter?
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>A laparoscopy specialist is a surgeon trained specifically to operate through small incisions with a camera and long instruments, rather than through a large cut.</li>
                <li>The technique demands hand-eye coordination, a deep knowledge of pelvic anatomy and the judgement to know when to switch to open surgery for safety.</li>
                <li>Experience matters because pelvic organs lie close to the bladder, bowel, ureters and large blood vessels, and delicate work needs a steady, prepared team.</li>
                <li>A gynaecologist with laparoscopy training understands not only the operation but also your hormones, periods, fertility plans and long-term health.</li>
                <li>You should feel free to ask any surgeon about their training, the number of similar procedures they perform and what happens if a problem arises.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                About Dr. Priyanka Pachauri
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Education: MBBS from Gajra Raja Medical College, Gwalior, and MS in Obstetrics & Gynaecology from Sardar Patel Medical College, Bikaner.</li>
                <li>Experience: More than 14 years of clinical practice across obstetrics, gynaecology, infertility and minimal access surgery.</li>
                <li>Current roles: Co-Founder and Consultant at Shree Advanced Urogynae Clinic, Moradabad, and Consultant Gynaecologist at Ujala Cygnus BrightStar Hospital, New Moradabad.</li>
                <li>Technology: 3D laparoscopic systems for magnified, depth-accurate vision during surgery.</li>
                <li>Manner: Patients describe clear, patient explanations and a calm, respectful approach, even when the diagnosis is worrying.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Symptoms That May Need a Laparoscopy Evaluation
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Chronic pelvic pain: Pain in the lower abdomen lasting more than a few months, especially if tests are normal.</li>
                <li>Severe period pain: Pain that disturbs daily life and does not improve with usual medicines may suggest endometriosis or adenomyosis.</li>
                <li>Pain during intercourse: Can be linked to endometriosis, adhesions or pelvic conditions.</li>
                <li>Heavy or prolonged bleeding: May be related to fibroids, adenomyosis or other uterine problems.</li>
                <li>Difficulty conceiving: When basic tests are normal or suggest tubal or pelvic disease.</li>
                <li>Ovarian cysts or masses on ultrasound: Especially those that are large, persistent, painful or complex.</li>
                <li>Pelvic heaviness or bulge: May signal uterine or vaginal vault prolapse.</li>
              </ul>

              <p className="text-gray-700">
                Many of these symptoms have other, simpler causes, so evaluation begins with history, examination and ultrasound before any decision about surgery.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Diagnostic Laparoscopy: Seeing the Problem Directly
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>What it is: A short procedure in which a thin camera is passed through a small cut near the navel to examine the pelvic organs directly.</li>
                <li>Why it is done: Some conditions, such as early endometriosis or adhesions, may not appear on scans, and a direct view can confirm or rule them out.</li>
                <li>See and treat: If a treatable problem is found, it can often be corrected during the same anaesthesia, as discussed and consented to in advance.</li>
                <li>Fertility benefits: It can check the tubes, uterus and ovaries when other tests leave questions.</li>
                <li>Not for everyone: Many women are diagnosed without it, using examination, scans and hysteroscopy, so it is recommended only when it will change your treatment.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Operative Laparoscopy: What Can Be Treated
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Ovarian cysts: Removal of the cyst while preserving healthy ovarian tissue.</li>
                <li>Fibroids: Removal of fibroids with the uterus preserved, or hysterectomy when appropriate.</li>
                <li>Endometriosis and adhesions: Excision of deposits, chocolate cysts and scar bands to relieve pain and help fertility.</li>
                <li>Uterine or vaginal vault prolapse: Repair by laparoscopic sacrocolpopexy or sacrohysteropexy in suitable women.</li>
                <li>Benign uterine disease: Laparoscopic hysterectomy for selected conditions after alternatives are discussed.</li>
                <li>Family planning: Laparoscopic sterilization as a permanent option, after careful counselling.</li>
              </ul>

              <p className="text-gray-700">
                Your doctor will tell you whether laparoscopy is suitable or whether a different approach is safer for you.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Laparoscopy and Hysteroscopy: Working Together
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Laparoscopy looks at the outside of the uterus, the ovaries, tubes and pelvis through the abdomen.</li>
                <li>Hysteroscopy looks inside the uterine cavity through the vagina, with no abdominal cuts.</li>
                <li>For infertility or abnormal bleeding, doing both can give a complete picture of the uterus and pelvis.</li>
                <li>Hysteroscopic polypectomy can remove polyps, often as day care, and tissue is sent for testing.</li>
                <li>A single specialist trained in both can coordinate diagnosis and treatment smoothly.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How to Prepare for Laparoscopy
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Medical check: Blood tests, ultrasound and a pre-anaesthesia check-up to ensure you are fit for surgery.</li>
                <li>Medicines: Tell us about every tablet, supplement, blood thinner, diabetes medicine or herbal product you take. We will advise which to continue or stop.</li>
                <li>Fasting: You will be told exactly when to stop eating and drinking before surgery.</li>
                <li>Consent and counselling: You should understand the reason for surgery, alternatives, expected benefits and risks before you sign.</li>
                <li>Practical planning: Arrange a family member to accompany you, comfortable clothes and help at home after discharge.</li>
                <li>Questions: Write down anything you are unsure about, and ask until you feel comfortable.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                What Happens on the Day of Surgery
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>You are welcomed, checked by the anaesthesia and surgical team and prepared calmly.</li>
                <li>The procedure is done under general anaesthesia, so you are asleep and do not feel pain.</li>
                <li>A few small cuts are made, the abdomen is gently inflated with gas and the surgery is performed with a 3D camera and fine instruments.</li>
                <li>Tissue that is removed is sent for histopathology when needed.</li>
                <li>After surgery you are observed in recovery, given pain relief and helped to sit and walk when safe.</li>
                <li>Your family is updated after the procedure with a clear explanation.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Safety: How We Reduce Risk
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Careful selection of patients and honest discussion of alternatives.</li>
                <li>Thorough pre-surgery evaluation to identify hidden risks.</li>
                <li>A trained surgical and anaesthesia team and proper sterile technique.</li>
                <li>Clear consent that includes the possibility of converting to open surgery if safety requires it.</li>
                <li>Monitoring after surgery, with clear instructions and follow-up.</li>
              </ul>

              <p className="text-gray-700">
                No operation is free of risk. Possible complications include bleeding, infection, injury to nearby organs and anaesthesia-related problems, and we discuss how likely they are in your case.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Recovery After Laparoscopy
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>First days: Mild pain, bloating and shoulder discomfort from the gas are common and usually settle quickly with medicines and walking.</li>
                <li>Activity: Gentle walking is encouraged early. Heavy lifting, intense exercise and driving should wait until your doctor permits.</li>
                <li>Wound care: Keep the small cuts clean and dry and follow your discharge instructions.</li>
                <li>Diet: Start with light meals and fluids, and maintain good nutrition to support healing.</li>
                <li>Return to work: Depends on your surgery, your job and how you feel, and your doctor will give you a personal plan.</li>
                <li>Follow-up: A review visit to check your wounds, discuss the tissue report and plan further treatment if needed.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Warning Signs After Surgery
              </h2>

              <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700">
                <li>Fever, chills or a wound that becomes red, swollen or starts to discharge.</li>
                <li>Severe or worsening abdominal pain.</li>
                <li>Heavy vaginal bleeding or passing large clots.</li>
                <li>Persistent vomiting, or inability to pass urine or stool.</li>
                <li>Shortness of breath, chest pain or swelling and pain in one leg.</li>
              </ul>

              <p className="text-gray-700">
                Contact us immediately or go to the nearest emergency facility.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Laparoscopy and Future Pregnancy
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Laparoscopy is often used to treat the causes of infertility, and many women plan pregnancy after recovery.</li>
                <li>After fibroid removal or cyst surgery, your doctor will advise on when to try for a baby and how to monitor the pregnancy.</li>
                <li>After hysterectomy or sterilization, pregnancy is not possible, which is why counselling before the procedure is so important.</li>
                <li>If you are planning IVF, we coordinate the surgical and fertility plans.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Myths and Facts About Laparoscopy
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>Myth: Laparoscopy means no recovery time. Fact: Recovery is usually quicker, but it is still surgery and needs rest.</li>
                <li>Myth: Every problem can be fixed by keyhole surgery. Fact: Some conditions need open surgery or medical treatment instead.</li>
                <li>Myth: A small cut means a minor operation. Fact: Complex procedures can be done through small cuts and need real expertise.</li>
                <li>Myth: Surgery is always the answer to pain. Fact: Many women improve with medicines or lifestyle changes, and surgery is advised only when needed.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Second Opinion and Transparent Advice
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>If you were advised hysterectomy, cyst removal or another surgery elsewhere and feel unsure, you are welcome to come for a second opinion.</li>
                <li>Please bring your scans, reports and prescriptions so that we can review them carefully.</li>
                <li>You will be told plainly whether surgery is needed, when it can wait and what alternatives exist.</li>
                <li>We also explain the expected charges so that you can plan calmly.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book Your Consultation Today
              </h2>

              <p className="mb-4 text-gray-700">
                Get a clear diagnosis and honest advice from a specialist who will explain every step of your care.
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