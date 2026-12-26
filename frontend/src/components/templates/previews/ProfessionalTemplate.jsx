import About from "../site/About";
import Contact from "../site/Contact";
import Faq from "../site/Faq";
import Founder from "../site/Founder";
import Gallery from "../site/Gallery";
import Hero from "../site/Hero";
import InfoBar from "../site/InfoBar";
import Portfolio from "../site/Portfolio";
import Reviews from "../site/Reviews";
import Services from "../site/Services";
import SiteShell from "../site/SiteShell";
import Stats from "../site/Stats";

// Professional ₹2,999/-: Standard + portfolio, gallery and reviews
function ProfessionalTemplate({ business, theme, showMap = true }) {
  return (
    <SiteShell
      tier="professional"
      business={business}
      theme={theme}
      menu={["about", "services", "portfolio", "gallery", "reviews"]}
    >
      <Hero variant="split" />
      <InfoBar />
      <About />
      <Services />
      <Portfolio />
      <Stats />
      <Gallery />
      <Founder />
      <Reviews />
      <Faq />
      <Contact showMap={showMap} />
    </SiteShell>
  );
}

export default ProfessionalTemplate;
