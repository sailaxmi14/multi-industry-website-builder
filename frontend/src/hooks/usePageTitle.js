import { useEffect } from "react";

const HOME_TITLE = "ClickNGo - Website Builder";

// Names the browser tab while a page is open
function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ClickNGo` : HOME_TITLE;

    return () => {
      document.title = HOME_TITLE;
    };
  }, [title]);
}

export default usePageTitle;

