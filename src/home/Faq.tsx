import { useId, useState } from "react";
import { faq } from "./content";

type FaqItemProps = (typeof faq)[number] & { open: boolean; onToggle: () => void };

function FaqItem({ question, answer, open, onToggle }: FaqItemProps) {
  const id = useId();
  return (
    <div className="faq-item">
      <button
        type="button"
        className="faq-question"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
      >
        {question}
        <span className="faq-toggle-icon" aria-hidden="true">
          +
        </span>
      </button>
      <div className="faq-reveal" id={id} inert={!open}>
        <div>
          <p className="faq-answer">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  // Only one answer is open at a time; opening another closes it.
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <h2 className="h2 section-title" id="faq-title">
          FAQ
        </h2>
        <p className="section-text">
          If you can't find your answer here, feel free to contact us via our
          email or social media! FAQ last updated December 27, 2026.
        </p>
        <div className="faq-list">
          {faq.map(({ question, answer }) => (
            <FaqItem
              key={question}
              question={question}
              answer={answer}
              open={openQuestion === question}
              onToggle={() => setOpenQuestion(openQuestion === question ? null : question)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
