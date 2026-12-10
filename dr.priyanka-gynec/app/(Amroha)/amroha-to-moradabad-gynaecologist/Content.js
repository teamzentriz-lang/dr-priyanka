import Banner from "./Banner";

const visitPlans = [
  {
    title: "First consultation",
    description:
      "Confirm an appointment, gather previous reports and prescriptions, and write down the questions you want to discuss.",
  },
  {
    title: "Follow-up visit",
    description:
      "Bring the notes and test results from your last visit, along with any updates you want to share with the doctor.",
  },
  {
    title: "Visit with family",
    description:
      "If someone is accompanying you, plan the journey together and keep the clinic's confirmed appointment details handy.",
  },
];

export default function AmrohaToMoradabadGynaecologist() {
  return (
    <main className="bg-white">
      <Banner />

      <section className="px-6 py-12 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-3xl font-semibold text-[#004b28]">
            Plan your visit from Amroha to Moradabad
          </h2>
          <p className="mb-8 leading-relaxed text-[#1b2a26]/80">
            The clinic is in Moradabad. Contact the clinic before travelling to
            confirm your appointment, current timings, and which records to
            bring. These sample plans are for visit preparation only.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {visitPlans.map((plan) => (
              <article
                key={plan.title}
                className="rounded-2xl border border-[#004b28]/15 p-6"
              >
                <h3 className="mb-3 text-xl font-semibold text-[#004b28]">
                  {plan.title}
                </h3>
                <p className="leading-relaxed text-[#1b2a26]/75">
                  {plan.description}
                </p>
              </article>
            ))}
          </div>

          <h3 className="mb-3 mt-10 text-xl font-semibold text-[#004b28]">
            Family checklist
          </h3>
          <ul className="list-disc space-y-2 pl-6 leading-relaxed text-[#1b2a26]/75">
            <li>Confirm the appointment and clinic details before departure.</li>
            <li>Bring relevant medical reports, prescriptions, and test results.</li>
            <li>Note your questions and any updates since your last visit.</li>
            <li>Allow time for travel and the consultation.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
