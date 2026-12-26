import Brand from "../Brand";
import ExampleStage from "./ExampleStage";
import { defaultExampleKey } from "./examples";

import "../../assets/styles/marketing/auth.css";

// Form on one side, a live example website on the other
function AuthLayout({ title, text, error, example = defaultExampleKey, caption, children }) {
  return (
    <div className="auth">
      <div className="auth-side">
        <Brand />

        <div className="auth-form">
          <h1>{title}</h1>
          <p>{text}</p>
          {error && (
            <div className="alert alert-danger" role="alert">{error}</div>
          )}
          {children}
        </div>
      </div>

      <aside className="auth-example" aria-label="Example website">
        <p>{caption}</p>
        <ExampleStage first={example} />
      </aside>
    </div>
  );
}

export default AuthLayout;
