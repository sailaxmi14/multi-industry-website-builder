import { useEffect, useRef, useState } from "react";
import { LuX } from "react-icons/lu";

const CLOSING_TIME = 160;

// Pop-up window built on the browser's own dialog, which keeps the keyboard
// focus inside. Escape, the close button and a click outside all close it.
//
//   size: "small" | "medium" | "large" | "full"
//   icon, tone, title, text: heading (leave title out to draw your own)
//   actions: buttons along the bottom edge
//   locked: true while something is being saved, so it cannot be closed
//   children may be a function that receives close()
function Modal({
  size = "small", className = "", label, icon, tone = "", title, text,
  actions, locked = false, onClose, children
}) {
  const dialog = useRef(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    if (!element.open) element.showModal();
    // Start on the window itself, unless an input asked for the focus
    if (document.activeElement?.tagName !== "INPUT") element.focus();
    document.body.style.overflow = "hidden";
    // Keeps the page behind from jumping when its scrollbar disappears
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    return () => {
      element.close();
      // The keyboard continues where it was before the pop-up opened
      if (opener?.isConnected) opener.focus({ preventScroll: true });
      Object.assign(document.body.style, { overflow, paddingRight });
    };
  }, []);

  const close = () => {
    if (locked || closing) return;

    setClosing(true);

    // Lets the closing movement finish first
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, CLOSING_TIME);
  };

  const content = (value) =>
    typeof value === "function" ? value(close) : value;

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      className={`modal-window modal-${size} ${className}${
        closing ? " is-closing" : ""
      }`}
      aria-label={label || title}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        close();
      }}
      onMouseDown={(event) => {
        // The dialog itself is only hit when the click is on its backdrop
        if (event.target === event.currentTarget) close();
      }}
    >
      {title && (
        <header className="modal-head">
          {icon && <span className={`modal-icon ${tone}`}>{icon}</span>}
          <div>
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
          <button
            type="button"
            className="btn btn-quiet icon-button"
            aria-label="Close"
            disabled={locked}
            onClick={close}
          >
            <LuX aria-hidden="true" />
          </button>
        </header>
      )}

      {title
        ? children && <div className="modal-body">{content(children)}</div>
        : content(children)}

      {actions && <footer className="modal-actions">{content(actions)}</footer>}
    </dialog>
  );
}

export default Modal;
