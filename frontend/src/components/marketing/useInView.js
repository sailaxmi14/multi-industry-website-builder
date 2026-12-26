import { useEffect, useRef, useState } from "react";

// True from the moment an element comes near the screen. Live previews far
// down the page are drawn only when the visitor gets close to them.
function useInView(rootMargin = "500px") {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (seen) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setSeen(true);
    }, { rootMargin });

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [rootMargin, seen]);

  return [ref, seen];
}

export default useInView;
