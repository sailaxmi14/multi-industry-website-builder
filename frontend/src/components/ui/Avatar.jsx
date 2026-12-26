// First letters of a name in a circle
function Avatar({ name = "", className = "" }) {
  const words = name.trim().split(/\s+/);
  const letters = [words[0], words.length > 1 ? words.at(-1) : ""]
    .map((word) => [...word][0] || "")
    .join("");

  return (
    <span className={`avatar ${className}`} aria-hidden="true">
      {letters.toUpperCase() || "?"}
    </span>
  );
}

export default Avatar;
