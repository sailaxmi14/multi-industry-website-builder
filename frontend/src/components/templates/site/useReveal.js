import { useEffect } from "react";

// Premium: shows each [data-reveal] block as it scrolls into view. Runs again
// when the details change, because new sections may have appeared.
export default function useReveal(root, animated, site) {
  useEffect(() => {
    if (!animated) return;

    const items = [...root.current.querySelectorAll(
      "[data-reveal]:not(.is-visible)"
    )];

    const showAll = () =>
      items.forEach((item) => item.classList.add("is-visible"));

    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    // The browser reports once for every item straight away. If it stays
    // silent, show everything instead of leaving empty space.
    const fallback = setTimeout(showAll, 2500);

    const observer = new IntersectionObserver((changes) => {
      clearTimeout(fallback);

      for (const change of changes) {
        if (change.isIntersecting) {
          change.target.classList.add("is-visible");
          observer.unobserve(change.target);
        }
      }
    }, {
      // Measured from the block's edge, not as a share of its height: a long
      // list on a phone is never 12% visible, so it would stay hidden.
      rootMargin: "0px 0px -80px 0px"
    });

    items.forEach((item) => observer.observe(item));

    return () => {
      clearTimeout(fallback);
      observer.disconnect();
    };
  }, [root, animated, site]);
}
