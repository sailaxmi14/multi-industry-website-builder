import { Link } from "react-router-dom";

function Brand({ to = "/", onDark = false, onClick }) {
  return (
    <Link
      className={`brand${onDark ? " on-dark" : ""}`}
      to={to}
      onClick={onClick}
    >
      <img src="/favicon.svg" alt="" aria-hidden="true" />
      ClickNGo
    </Link>
  );
}

export default Brand;

