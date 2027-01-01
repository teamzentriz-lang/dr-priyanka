// components/FertilitySpecialistInMoradabad.js

import Link from "next/link";
import { Award, Globe, Mail, MapPin, Phone } from "lucide-react";
import LandingEnquiryForm from "@/components/LandingEnquiryForm";
import Banner from "./Banner";

export default function FertilitySpecialistInMoradabad() {
  const faqs = [
    {
      q: "Should both partners attend?",
      a: "Ideally, yes. Fertility assessment concerns both partners.",
    },
    {
      q: "Can regular periods still be linked with infertility?",
      a: "Yes. Tubes, sperm, age or other factors may be involved.",
    },
    {
      q: "Is AMH a test of egg quality?",
      a: "No. It mainly helps estimate ovarian reserve.",
    },
    {
      q: "Can stress alone explain infertility?",
      a: "Do not assume so. A proper evaluation is important.",
    },
    {
      q: "Is one semen test enough?",
      a: "Not always. Abnormal results may need repeating.",
    },
    {
      q: "Can fibroids affect pregnancy?",
      a: "Some can, depending on location and size.",
    },
    {
      q: "Does every patient need laparoscopy?",
      a: "No. It is advised for specific reasons.",
    },
    {
      q: "Can a specialist guarantee pregnancy?",
      a: "No. Outcomes vary between couples.",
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
                Fertility Specialist in Moradabad: Finding Answers Before Choosing Treatment
              </h1>

              <h2 className="mb-4 text-xl font-semibold text-gray-900">
                When Pregnancy Takes Longer Than Expected
              </h2>

              <p className="mb-4 text-gray-700">
                Seeing one pregnancy test after another come back negative can leave you wondering whether something is wrong, yet the answer cannot be found by guessing or comparing yourself with other couples.
              </p>

              <p className="mb-4 text-gray-700">
                A fertility specialist in Moradabad can help you understand possible barriers to conception, choose relevant investigations and plan the next step according to your age, history and hopes.
              </p>

              <p className="mb-4 text-gray-700">
                Seeing a specialist does not mean you must start IVF, because lifestyle guidance, treatment of a medical condition or simpler fertility methods may be suitable for some couples.
              </p>

              <p className="text-gray-700">
                The process works best when both partners take part, share information honestly and support each other without assigning blame.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Meet Your Fertility Specialist
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Dr. Priyanka Pachauri
              </h3>

              <p className="mb-4 text-gray-700">
                Dr. Priyanka Pachauri is a Consultant Obstetrician, Gynaecologist and Infertility Specialist who offers fertility care alongside gynaecological surgery and pregnancy services.
              </p>

              <p className="mb-4 text-gray-700">
                She completed her MBBS at GRMC Gwalior, her MS in Obstetrics and Gynaecology at SPMC Bikaner and an Advanced Fellowship in Infertility.
              </p>

              <p className="mb-4 text-gray-700">
                Her fellowships in Minimal Access and Laparoscopic Surgery are relevant when conditions affecting the pelvis need surgical assessment or treatment.
              </p>

              <p className="text-gray-700">
                She is Co-Founder and Consultant at Shree Advanced Urogynae Clinic and consults at Ujala Cygnus BrightStar Hospital in Moradabad.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                How a Fertility Specialist Can Help
              </h2>

              <p className="mb-4 text-gray-700">
                A specialist reviews how long you have been trying, earlier pregnancies, menstrual cycles, previous treatment and any illness that might affect conception.
              </p>

              <p className="mb-4 text-gray-700">
                Investigations are selected to answer practical questions about egg release, sperm health, the fallopian tubes and the environment inside the uterus.
              </p>

              <p className="mb-4 text-gray-700">
                Results should be explained together, since one borderline report may not describe your true chances or justify an expensive treatment by itself.
              </p>

              <p className="text-gray-700">
                Your care plan can set sensible review points, so you are not repeating the same medicines for many months without reassessing progress.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                When Should You Book a Consultation?
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Based on Age and Time
              </h3>

              <p className="mb-4 text-gray-700">
                Women under 35 are generally advised to seek assessment after one year of regular unprotected intercourse without pregnancy.
              </p>

              <p className="mb-4 text-gray-700">
                For women aged 35 or older, evaluation after six months is sensible, while those above 40 should arrange advice without unnecessary delay.
              </p>

              <p className="mb-6 text-gray-700">
                You can also book a preconception visit before reaching these periods if you have concerns or want to plan ahead.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Reasons to Seek Advice Earlier
              </h3>

              <p className="mb-4 text-gray-700">
                Very irregular or absent periods, severe period pain, known fibroids or previous pelvic infection deserve earlier attention.
              </p>

              <p className="mb-4 text-gray-700">
                Repeated pregnancy loss, ectopic pregnancy, ovarian surgery or treatment for cancer may also affect the timing and type of evaluation.
              </p>

              <p className="text-gray-700">
                A man with a poor semen report, testicular surgery, erection difficulty or ejaculation problems should not postpone assessment.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Your First Fertility Appointment
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Information to Bring
              </h3>

              <p className="mb-4 text-gray-700">
                Carry previous scans, blood reports, semen analyses, operation notes and details of medicines or fertility treatment used before.
              </p>

              <p className="mb-4 text-gray-700">
                Record your recent period dates and note whether ovulation tests, temperature tracking or follicular scans have been used.
              </p>

              <p className="mb-6 text-gray-700">
                Include pregnancy losses and earlier births, even if they happened years ago or with a different partner, and request privacy when needed.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Questions About Daily Life
              </h3>

              <p className="mb-4 text-gray-700">
                Your doctor may ask about weight changes, sleep, tobacco, alcohol, work exposures and medicines, including hormones or bodybuilding products.
              </p>

              <p className="mb-4 text-gray-700">
                Testosterone injections or gels can suppress sperm production, so men should mention them and speak to a specialist before making changes.
              </p>

              <p className="text-gray-700">
                Honest discussion of intercourse frequency or sexual pain helps identify practical barriers that laboratory reports may not reveal.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Understanding Female Fertility Tests
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Ovulation and Hormones
              </h3>

              <p className="mb-4 text-gray-700">
                A menstrual history, correctly timed blood tests and follicular scans can help show whether and when ovulation is taking place.
              </p>

              <p className="mb-6 text-gray-700">
                Thyroid or prolactin problems may disturb cycles, so these tests may be advised when your history suggests them.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Ovarian Reserve
              </h3>

              <p className="mb-4 text-gray-700">
                AMH and antral follicle count provide information about remaining egg supply and likely response to fertility medicines.
              </p>

              <p className="mb-4 text-gray-700">
                A low result does not mean pregnancy is impossible, and a high result does not guarantee good egg quality or conception.
              </p>

              <p className="mb-6 text-gray-700">
                Age remains an important factor and should be considered together with test findings when deciding how quickly to proceed.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Uterus and Fallopian Tubes
              </h3>

              <p className="mb-4 text-gray-700">
                Ultrasound can identify some fibroids, ovarian cysts and uterine concerns, although it cannot routinely confirm that the tubes are open.
              </p>

              <p className="mb-4 text-gray-700">
                Specific tubal tests may be suggested before ovulation treatment or IUI, after pregnancy and relevant infection have been excluded.
              </p>

              <p className="text-gray-700">
                Hysteroscopy may be considered when a polyp, adhesion or another abnormality inside the uterus is suspected.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Why Male Fertility Testing Matters
              </h2>

              <p className="mb-4 text-gray-700">
                Semen analysis is usually one of the simplest early tests and measures volume, sperm concentration, movement and shape.
              </p>

              <p className="mb-4 text-gray-700">
                Follow the laboratory’s abstinence and collection instructions, and mention fever or recent illness because these can affect results.
              </p>

              <p className="mb-4 text-gray-700">
                An unexpected result may need repeating, while very low or absent sperm calls for focused specialist evaluation.
              </p>

              <p className="text-gray-700">
                DNA fragmentation testing or AI-assisted semen analysis may be discussed when the added information could influence care.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Common Causes and Possible Treatment
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                PCOS and Irregular Ovulation
              </h3>

              <p className="mb-4 text-gray-700">
                PCOS can make ovulation unpredictable, but it does not mean that a woman can never become pregnant.
              </p>

              <p className="mb-4 text-gray-700">
                Care may include healthy weight and activity goals, correction of metabolic concerns and ovulation medicines under monitoring.
              </p>

              <p className="mb-6 text-gray-700">
                Do not take fertility tablets repeatedly without medical advice, as response and the risk of multiple pregnancy need attention.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Endometriosis
              </h3>

              <p className="mb-4 text-gray-700">
                Endometriosis may affect pelvic anatomy, ovarian reserve and fertility, particularly when disease involves the ovaries or tubes.
              </p>

              <p className="mb-4 text-gray-700">
                Planning should balance pain relief with pregnancy goals, because some hormonal medicines used for symptoms prevent conception.
              </p>

              <p className="mb-6 text-gray-700">
                Surgery may help selected women, but repeated ovarian operations can reduce egg reserve and require careful discussion.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Fibroids and Uterine Polyps
              </h3>

              <p className="mb-4 text-gray-700">
                Not every fibroid affects fertility, so its position, size and effect on the uterine cavity matter.
              </p>

              <p className="mb-6 text-gray-700">
                Myomectomy or hysteroscopic removal may be considered when findings suggest that treatment could be beneficial.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Blocked Fallopian Tubes
              </h3>

              <p className="mb-4 text-gray-700">
                Blocked tubes can prevent sperm from reaching the egg or an embryo from travelling normally to the uterus.
              </p>

              <p className="mb-6 text-gray-700">
                Treatment depends on the location and extent of damage, the woman’s age and other fertility findings, with IVF often discussed.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Unexplained Infertility
              </h3>

              <p className="mb-4 text-gray-700">
                Sometimes standard tests do not identify a clear cause, which can feel frustrating but does not mean your experience is imagined.
              </p>

              <p className="text-gray-700">
                Expectant management, ovulation stimulation with IUI or IVF may be options according to age and duration of infertility.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Choosing the Right Treatment Pathway
              </h2>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Timed Intercourse and Ovulation Induction
              </h3>

              <p className="mb-4 text-gray-700">
                Some couples benefit from correctly timing intercourse, with medicine used when ovulation is irregular and the other findings are suitable.
              </p>

              <p className="mb-6 text-gray-700">
                Follicular monitoring tracks response and helps identify when treatment should be adjusted or a cycle should be cancelled.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Intrauterine Insemination
              </h3>

              <p className="mb-4 text-gray-700">
                IUI places prepared sperm inside the uterus near ovulation and may involve partner sperm or legally screened donor sperm.
              </p>

              <p className="mb-6 text-gray-700">
                It is usually considered when at least one fallopian tube is open and sperm findings support a reasonable chance.
              </p>

              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                IVF and ICSI
              </h3>

              <p className="mb-4 text-gray-700">
                IVF involves collecting eggs, fertilising them in a laboratory and transferring a suitable embryo into the uterus.
              </p>

              <p className="mb-4 text-gray-700">
                ICSI places a single sperm into a mature egg and is particularly useful for certain male-factor or fertilisation problems.
              </p>

              <p className="text-gray-700">
                Embryo freezing and GERI time-lapse monitoring are among the advanced options described by the practice.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Fertility Preservation and Repeated Loss
              </h2>

              <p className="mb-4 text-gray-700">
                Egg or embryo freezing can be discussed by eligible patients who wish to preserve fertility, including before treatment that may damage reproductive cells.
              </p>

              <p className="mb-4 text-gray-700">
                Stored eggs or embryos cannot guarantee a future baby, so ask about age-related outcomes, renewal of consent and storage charges.
              </p>

              <p className="text-gray-700">
                After repeated miscarriage, evaluation may include the uterus, hormones, blood conditions and genetics, although a cause is not always found.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Questions to Ask Before Starting Treatment
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                <li>What problem have the tests identified, and why is the proposed treatment more appropriate than the available alternatives?</li>
                <li>What is my realistic chance of a live birth, and how do age and diagnosis influence that estimate?</li>
                <li>Which medicines and scans will be needed, what side effects should I watch for and when will we review the plan?</li>
                <li>Where will each procedure take place, is the clinic registered for that service and what will the written estimate include?</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Caring for Your Health and Emotions
              </h2>

              <p className="mb-4 text-gray-700">
                A balanced diet, suitable activity, adequate sleep and avoiding tobacco support general reproductive health but cannot correct every cause.
              </p>

              <p className="mb-4 text-gray-700">
                Women trying to conceive should ask about folic acid, immunity and the safety of existing prescriptions before stopping or starting medicines.
              </p>

              <p className="mb-4 text-gray-700">
                Anxiety, guilt and relationship strain are common experiences, and counselling can provide a private space to talk through them.
              </p>

              <p className="text-gray-700">
                Protect yourselves from pressure by deciding together how much information to share with relatives and friends.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="mb-4 font-serif text-3xl text-gray-900">
                Book an Appointment in Moradabad
              </h2>

              <p className="mb-4 text-gray-700">
                Visit Dr. Priyanka Gynaec at A2, near Old Roadways, Gandhi Nagar, Moradabad, Uttar Pradesh 244001.
              </p>

              <p className="text-gray-700">
                Call +91 90797 65578 or message +91 89796 70705 on WhatsApp to arrange a fertility consultation.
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
                Call +91 90797 65578 or send a WhatsApp message to +91 89796 70705 to request a fertility consultation.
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