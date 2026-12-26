import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Every new page opens at the top. Back and Forward are left to the browser.
function ScrollToTop() {
  const { pathname } = useLocation();
  const action = useNavigationType();

  useEffect(() => {
    if (action !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [action, pathname]);

  return null;
}

export default ScrollToTop;
