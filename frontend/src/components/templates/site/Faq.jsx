import { useId } from "react";
import { LuPlus } from "react-icons/lu";

import Section from "./Section";
import { useSite } from "./siteContext";

// Questions and answers. Opening one closes the others.
function Faq() {
  const { site, theme } = useSite();
  const group = useId();

  if (!site.faqs.length) return null;

  return (
    <Section id="faq" title={theme.faqTitle}>
      <div className="site-faq">
        {site.faqs.map((faq, index) => (
          <details key={faq.id ?? index} name={group} open={index === 0}>
            <summary>{faq.question} <LuPlus aria-hidden="true" /></summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export default Faq;
