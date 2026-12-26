import About from "../site/About";
import Contact from "../site/Contact";
import Faq from "../site/Faq";
import Hero from "../site/Hero";
import InfoBar from "../site/InfoBar";
import Services from "../site/Services";
import SiteShell from "../site/SiteShell";

// Basic ₹999/-: company info, services and contact footer
function BasicTemplate({ business, theme }) {
  return (
    <SiteShell
      tier="basic"
      business={business}
      theme={theme}
      menu={["about", "services"]}
    >
      <Hero variant="centered" />
      <InfoBar />
      <About />
      <Services />
      <Faq />
      <Contact />
    </SiteShell>
  );
}

export default BasicTemplate;
