import About from "../site/About";
import Contact from "../site/Contact";
import Faq from "../site/Faq";
import Founder from "../site/Founder";
import Hero from "../site/Hero";
import InfoBar from "../site/InfoBar";
import Services from "../site/Services";
import SiteShell from "../site/SiteShell";
import Stats from "../site/Stats";

// Standard ₹1,999/-: Basic + founder, stats counters and Google Map
function StandardTemplate({ business, theme, showMap = true }) {
  return (
    <SiteShell
      tier="standard"
      business={business}
      theme={theme}
      menu={["about", "services", "founder"]}
    >
      <Hero variant="side" />
      <InfoBar />
      <About />
      <Services />
      <Stats />
      <Founder />
      <Faq />
      <Contact showMap={showMap} />
    </SiteShell>
  );
}

export default StandardTemplate;
