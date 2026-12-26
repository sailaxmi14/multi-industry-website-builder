import { useEffect, useState } from "react";

import { formatDay } from "../utils/format";

const today = () => formatDay(new Date());

// Today's date, such as "Fri, 25 Dec 2026". It is always the real one: it
// changes at midnight on an open page, and when a sleeping computer wakes up.
function useToday() {
  const [day, setDay] = useState(today);

  useEffect(() => {
    const update = () => setDay(today());
    const timer = setInterval(update, 30000);

    document.addEventListener("visibilitychange", update);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return day;
}

export default useToday;
