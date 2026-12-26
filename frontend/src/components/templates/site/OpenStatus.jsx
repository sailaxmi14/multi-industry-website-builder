import { useSite } from "./siteContext";

// "● Open now, until 6 pm". Shown only when the client entered their hours.
function OpenStatus() {
  const { status } = useSite().site;

  if (!status) return null;

  return (
    <span className={`open-status${status.isOpen ? " is-open" : ""}`}>
      {status.text}
    </span>
  );
}

export default OpenStatus;
