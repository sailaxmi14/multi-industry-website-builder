import { Link } from "react-router-dom";
import { LuBookOpen, LuCreditCard, LuGlobe, LuUserRound } from "react-icons/lu";

import PageHead from "../components/dashboard/PageHead";

const topics = [
  {
    Icon: LuBookOpen,
    title: "Create and edit a website",
    text: "Save your business details in the website form. You can edit the details later from My Websites.",
    to: "/websites",
    link: "Go to My Websites"
  },
  {
    Icon: LuCreditCard,
    title: "Plans and payments",
    text: "Each website has a one-time plan payment. Payments here use a simulated test checkout, or Stripe Test Mode when configured.",
    to: "/billing",
    link: "View Billing"
  },
  {
    Icon: LuGlobe,
    title: "Publishing",
    text: "A website is published after a successful verified checkout. You can take a paid website offline or bring it back online from its details.",
    to: "/websites",
    link: "Manage Websites"
  },
  {
    Icon: LuUserRound,
    title: "Account access",
    text: "Update your account name or change your password in Settings. Your login email is read-only.",
    to: "/settings",
    link: "Open Settings"
  }
];

function HelpCentre() {
  return (
    <>
      <PageHead
        title="Help Centre"
        text="Quick answers about building, publishing, payments, and your account."
      />
      <div className="help-grid">
        {topics.map(({ Icon, title, text, to, link }) => (
          <section className="panel help-card" key={title}>
            <Icon aria-hidden="true" />
            <h2>{title}</h2>
            <p>{text}</p>
            <Link to={to}>{link}</Link>
          </section>
        ))}
      </div>
    </>
  );
}

export default HelpCentre;
