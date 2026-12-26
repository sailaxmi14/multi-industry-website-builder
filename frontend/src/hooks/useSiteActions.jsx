import { useState } from "react";

import DeleteModal from "../components/dashboard/DeleteModal";
import ShareModal from "../components/dashboard/ShareModal";
import VisibilityModal from "../components/dashboard/VisibilityModal";

const windows = {
  share: ShareModal,
  remove: DeleteModal,
  visibility: VisibilityModal
};

// The pop-ups every website card and page can open:
//   const { act, dialog } = useSiteActions();
//   act("share", website) … and draw {dialog} once on the page
function useSiteActions({ onDeleted } = {}) {
  const [current, setCurrent] = useState(null);
  const close = () => setCurrent(null);
  const Window = current && windows[current.action];

  return {
    act: (action, website) => setCurrent({ action, website }),
    dialog: Window && (
      <Window
        website={current.website}
        onClose={close}
        onDeleted={(id) => {
          close();
          onDeleted?.(id);
        }}
      />
    )
  };
}

export default useSiteActions;
