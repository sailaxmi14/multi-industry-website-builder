import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Links such as /#how-it-works move to that part of the page. The router
// changes the address but does not scroll by itself.
function useHashScroll() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!hash) return;

    // Wait until the page has opened at the top (ScrollToTop)
    const timer = setTimeout(() =>
      document.getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView({ block: "start" }), 60);

    return () => clearTimeout(timer);
  }, [hash, key]);
}

export default useHashScroll;
