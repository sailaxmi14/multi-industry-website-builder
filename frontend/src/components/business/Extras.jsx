import suggestions from "../../data/suggestions";
import EntryList from "./EntryList";
import Field from "./Field";
import IdeaChips from "./IdeaChips";
import OpeningHours from "./OpeningHours";

const MAX_QUESTIONS = 15;

const createQuestion = () => ({ question: "", answer: "" });

const isEmpty = ({ question, answer }) => !question.trim() && !answer.trim();

// Optional additions, shown on every template once they are filled in
function Extras({ data, industry, phone, onChange }) {
  const { whatsapp, openingHours, faqs } = data;
  const used = faqs.map(({ question }) => question.trim());
  const ideas = (suggestions[industry]?.questions || [])
    .filter((question) => !used.includes(question));

  return (
    <>
      <section className="form-part">
        <h3>WhatsApp</h3>
        <p>Visitors can start a chat with one tap.</p>

        <div className="form-grid">
          <div>
            <Field label="WhatsApp number">
              <input
                type="tel"
                className="form-control"
                placeholder="+91 98765 43210"
                maxLength={24}
                value={whatsapp}
                onChange={(e) => onChange("whatsapp", e.target.value)}
              />
            </Field>
            {!whatsapp && phone.trim() && (
              <IdeaChips
                label="Use your phone number:"
                ideas={[phone.trim()]}
                onChoose={(number) => onChange("whatsapp", number)}
              />
            )}
          </div>
        </div>
      </section>

      <section className="form-part">
        <h3>Opening hours</h3>
        <p>Your website shows them and says whether you are open right now.</p>
        <OpeningHours
          hours={openingHours}
          onChange={(hours) => onChange("openingHours", hours)}
        />
      </section>

      <section className="form-part">
        <h3>Common questions</h3>
        <p>Answers here save your customers and you a phone call.</p>

        {faqs.length < MAX_QUESTIONS && (
          <IdeaChips
            label="Often asked:"
            ideas={ideas}
            onChoose={(question) =>
              onChange("faqs", [
                ...faqs.filter((faq) => !isEmpty(faq)),
                { id: crypto.randomUUID(), question, answer: "" }
              ])
            }
          />
        )}

        <EntryList
          noun="Question"
          items={faqs}
          max={MAX_QUESTIONS}
          createItem={createQuestion}
          onChange={(items) => onChange("faqs", items)}
          renderFields={(item, update) => (
            <>
              <Field label="Question" optional={false}>
                <input
                  type="text"
                  className="form-control"
                  maxLength={200}
                  value={item.question}
                  onChange={(e) => update({ question: e.target.value })}
                />
              </Field>
              <Field label="Answer" optional={false}>
                <textarea
                  className="form-control"
                  rows="2"
                  maxLength={1000}
                  value={item.answer}
                  onChange={(e) => update({ answer: e.target.value })}
                />
              </Field>
            </>
          )}
        />
      </section>
    </>
  );
}

export default Extras;
