import usePageTitle from "../../hooks/usePageTitle";

// Heading of a dashboard page, with its buttons on the right
function PageHead({ title, tabTitle = title, text, children }) {
  usePageTitle(tabTitle);

  return (
    <header className="page-head">
      <div>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
      {children && <div className="page-head-actions">{children}</div>}
    </header>
  );
}

export default PageHead;
