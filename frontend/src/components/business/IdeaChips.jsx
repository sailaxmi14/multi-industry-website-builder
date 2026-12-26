import { LuPlus } from "react-icons/lu";

// Suggestions that fill in the form with one click
function IdeaChips({ label, ideas, onChoose }) {
  if (!ideas.length) return null;

  return (
    <div className="idea-chips" role="group" aria-label={label}>
      <span>{label}</span>
      {ideas.map((idea) => (
        <button key={idea} type="button" onClick={() => onChoose(idea)}>
          <LuPlus aria-hidden="true" /> {idea}
        </button>
      ))}
    </div>
  );
}

export default IdeaChips;
