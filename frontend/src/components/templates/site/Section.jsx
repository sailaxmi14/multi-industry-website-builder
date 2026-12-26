import { useSite } from "./siteContext";

// One part of the page. The theme decides if it is light, tinted or dark.
// Leave the title out to place your own heading next to a photo.
function Section({ id, title, text, aside, children }) {
  const { theme } = useSite();

  return (
    <section
      data-section={id}
      className={`site-section tone-${theme.tones[id] || "plain"}`}
    >
      <div className="site-wrap" data-reveal>
        {title && (
          <header className="site-head">
            <h2>{title}</h2>
            {text && <p>{text}</p>}
            {aside}
          </header>
        )}

        {children}
      </div>
    </section>
  );
}

export default Section;
