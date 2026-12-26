import { useSyncExternalStore } from "react";

// true while the screen matches, for example "(max-width: 767px)"
function useMediaQuery(query) {
  return useSyncExternalStore(
    (listener) => {
      const media = window.matchMedia(query);

      media.addEventListener("change", listener);

      return () => media.removeEventListener("change", listener);
    },
    () => window.matchMedia(query).matches
  );
}

export default useMediaQuery;
