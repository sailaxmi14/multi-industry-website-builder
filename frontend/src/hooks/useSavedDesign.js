import { useRef, useState } from "react";
import { toast } from "react-toastify";

import { saveDesign } from "../services/dashboardService";

// The chosen theme of one website. It shows at once and is saved in the
// background, one save after another, so quick changes cannot overtake
// each other.
function useSavedDesign(websiteId, startWith) {
  const [design, setDesign] = useState(startWith || {});
  const wanted = useRef(design);
  const saved = useRef(design);
  const queue = useRef(Promise.resolve());

  const changeDesign = (next) => {
    wanted.current = next;
    setDesign(next);

    const save = queue.current.catch(() => {}).then(async () => {
      // Something newer was chosen while this one waited
      if (wanted.current !== next) return;

      try {
        await saveDesign(websiteId, next);
        saved.current = next;
      } catch (error) {
        if (wanted.current !== next) return;

        wanted.current = saved.current;
        setDesign(saved.current);
        throw error;
      }
    });

    queue.current = save;
    save.catch((error) => {
      // Reported once. The theme on the screen is the saved one again.
      if (queue.current === save) queue.current = Promise.resolve();

      toast.error(error.message, { toastId: "design-error" });
    });
  };

  // Resolves when everything chosen so far is saved, or throws
  const whenSaved = () => queue.current;

  return { design, changeDesign, whenSaved };
}

export default useSavedDesign;
