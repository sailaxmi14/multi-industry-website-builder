import { useEffect, useId, useRef, useState } from "react";

// Button with a small panel under it. The panel closes on Escape, on a click
// outside, or when children (a function) call close().
function Popover({
  label, title, trigger, className = "btn btn-quiet icon-button",
  panelClass = "", children
}) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!open) return undefined;

    const opener = button.current;

    const onPointer = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };

    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
    };

    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);

      // The focused item left with the panel. Back on the button, a pop-up
      // opened from here can return the focus to it later.
      if (document.activeElement === document.body) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [open]);

  return (
    <div
      className="popover-root"
      ref={root}
      onBlur={(event) => {
        // The keyboard moved on to something outside the panel
        if (event.relatedTarget && !root.current.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={button}
        type="button"
        className={className}
        aria-label={label}
        title={title}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {trigger}
      </button>

      {open && (
        <div className={`popover-panel ${panelClass}`} id={id}>
          {typeof children === "function"
            ? children(() => setOpen(false))
            : children}
        </div>
      )}
    </div>
  );
}

export default Popover;
