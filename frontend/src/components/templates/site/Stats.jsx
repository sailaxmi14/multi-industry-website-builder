import { useEffect, useRef, useState } from "react";

import ThemeIcon from "../ThemeIcon";
import { useSite } from "./siteContext";

const COUNT_TIME = 1600;

function Stats() {
  const { site, theme, animated } = useSite();

  if (!site.stats.length) return null;

  return (
    <section
      className="site-stats"
      data-anchor="stats"
      aria-label="Our numbers"
    >
      <div className="site-wrap" data-reveal>
        {site.stats.map((stat, index) => (
          <div className="site-stat" key={stat.label}>
            <span className="site-icon">
              <ThemeIcon theme={theme} index={index + 1} />
            </span>
            <Counter value={Number(stat.value)} animated={animated} />
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// Premium: counts up the first time it is seen. The real number is there from
// the start, so it is also correct when nothing moves.
function Counter({ value, animated }) {
  const element = useRef(null);
  const [shown, setShown] = useState(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!animated || still || !("IntersectionObserver" in window)) return;

    let frame;

    const count = (start) => (now) => {
      const progress = Math.min((now - start) / COUNT_TIME, 1);

      if (progress === 1) {
        setShown(null);
        return;
      }

      setShown(Math.round(value * (1 - (1 - progress) ** 4)));
      frame = requestAnimationFrame(count(start));
    };

    const observer = new IntersectionObserver(([change]) => {
      if (!change.isIntersecting) return;

      observer.disconnect();
      frame = requestAnimationFrame(count(performance.now()));
    });

    observer.observe(element.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setShown(null);
    };
  }, [animated, value]);

  return (
    <strong ref={element}>{(shown ?? value).toLocaleString("en-IN")}</strong>
  );
}

export default Stats;
