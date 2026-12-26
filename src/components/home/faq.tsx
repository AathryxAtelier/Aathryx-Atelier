import { faq } from "@/data/faq";

/** Left open on purpose: an answer nobody has to click for is easier to quote. */
export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="gutter py-[14vh]">
      <h2 id="faq-title" className="headline reveal type-section">
        Fair questions.
      </h2>
      <dl className="mt-12 md:mt-20">
        {faq.map(({ question, answer }) => (
          <div
            key={question}
            className="group grid gap-x-[7vw] gap-y-4 border-t border-bone/20 py-8 transition-colors duration-700 hover:border-(--light) md:grid-cols-[5fr_7fr] md:py-12"
          >
            <dt className="headline text-[clamp(1.375rem,2.6vw,3rem)] leading-[1.05] transition-colors duration-700 group-hover:text-(--light)">
              {question}
            </dt>
            <dd className="max-w-[56ch] leading-relaxed wrap-anywhere text-bone/85 md:text-lg">{answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
