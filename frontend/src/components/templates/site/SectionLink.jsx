import { useSite } from "./siteContext";

// A link to a section of the same website
function SectionLink({ to, className, onFollow, children, ...rest }) {
  const { goTo } = useSite();

  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        onFollow?.();
        goTo(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export default SectionLink;
