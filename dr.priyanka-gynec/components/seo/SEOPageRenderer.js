function asText(value) {
  return typeof value === "string" || typeof value === "number" ? String(value) : "";
}

function Section({ section }) {
  const heading = asText(section.heading ?? section.title ?? section.name);
  const content = section.paragraphs ?? section.content;
  return (
    <section className="py-8">
      {heading ? <h2 className="text-2xl font-bold text-gray-900">{heading}</h2> : null}
      {Array.isArray(content)
        ? content.map((paragraph, index) => <p className="mt-4 leading-7 text-gray-700" key={index}>{asText(paragraph)}</p>)
        : typeof content === "string"
          ? <p className="mt-4 whitespace-pre-line leading-7 text-gray-700">{content}</p>
          : Array.isArray(section.items)
            ? <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">{section.items.map((item, index) => <li key={index}>{asText(item?.text ?? item)}</li>)}</ul>
            : null}
    </section>
  );
}

export default function SEOPageRenderer({ page }) {
  const data = page?.data ?? {};
  const hero = data.hero ?? {};
  const sections = Array.isArray(data.sections) ? data.sections : [];
  const faqs = Array.isArray(data.faqs) ? data.faqs : [];
  const schema = data.schema ?? page?.schema;
  const title = asText(hero.title ?? data.title ?? page?.title);
  const description = asText(hero.description ?? hero.subtitle ?? data.description);
  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {schema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} /> : null}
      <header className="rounded-2xl bg-pink-50 px-6 py-12 sm:px-10">
        {hero.eyebrow ? <p className="mb-3 font-semibold text-pink-700">{asText(hero.eyebrow)}</p> : null}
        {title ? <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">{title}</h1> : null}
        {description ? <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-700">{description}</p> : null}
        {hero.image?.url || hero.imageUrl ? <img className="mt-8 max-h-[28rem] w-full rounded-xl object-cover" src={hero.image?.url ?? hero.imageUrl} alt={asText(hero.image?.alt ?? hero.imageAlt ?? title)} /> : null}
      </header>
      <div className="mx-auto max-w-4xl">
        {sections.map((section, index) => <Section section={section} key={section.id ?? `${section.heading ?? section.title ?? "section"}-${index}`} />)}
        {faqs.length ? <section className="py-8" aria-labelledby="seo-faq-heading">
          <h2 className="text-2xl font-bold text-gray-900" id="seo-faq-heading">Frequently Asked Questions</h2>
          <div className="mt-5 divide-y divide-gray-200">{faqs.map((faq, index) => <details className="py-4" key={faq.id ?? index}>
            <summary className="cursor-pointer font-semibold text-gray-900">{asText(faq.question ?? faq.q ?? faq.title)}</summary>
            <p className="mt-3 leading-7 text-gray-700">{asText(faq.answer ?? faq.a ?? faq.content)}</p>
          </details>)}</div>
        </section> : null}
      </div>
    </article>
  );
}
