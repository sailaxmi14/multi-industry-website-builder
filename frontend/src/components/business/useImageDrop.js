import { useState } from "react";
import { toast } from "react-toastify";

import { imageProblem } from "../../utils/previewUrl";

// Accepts pictures from the file window or dropped from a folder.
// onFiles receives the files once all of them are usable.
function useImageDrop(onFiles) {
  const [over, setOver] = useState(false);

  const accept = (list) => {
    const files = [...list];
    const problem = files.map(imageProblem).find(Boolean);

    if (problem) toast.error(problem);
    else if (files.length) onFiles(files);
  };

  return {
    over,

    onSelect: (event) => {
      const files = [...event.target.files];

      // Allow choosing the same file again
      event.target.value = "";
      accept(files);
    },

    dropArea: {
      onDragOver: (event) => {
        event.preventDefault();
        setOver(true);
      },
      onDragLeave: () => setOver(false),
      onDrop: (event) => {
        event.preventDefault();
        setOver(false);
        accept(event.dataTransfer.files);
      }
    }
  };
}

export default useImageDrop;
