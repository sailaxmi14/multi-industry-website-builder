const colours = ["#1b727a", "#f2b33d", "#7fd6d8", "#17243d", "#e4785c"];
const PIECES = 44;

// Paper pieces that fall once. Spread by a fixed pattern, so drawing the page
// again does not move them. Hidden for people who prefer less motion.
function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: PIECES }, (_, index) => (
        <i
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            background: colours[index % colours.length],
            animationDelay: `${(index * 53) % 420}ms`,
            animationDuration: `${1900 + ((index * 131) % 1300)}ms`,
            "--drift": `${((index * 47) % 120) - 60}px`,
            "--turn": `${360 + ((index * 97) % 540)}deg`
          }}
        />
      ))}
    </div>
  );
}

export default Confetti;
