import About from "../site/About";
import Contact from "../site/Contact";
import Faq from "../site/Faq";
import Founder from "../site/Founder";
import Gallery from "../site/Gallery";
import Hero from "../site/Hero";
import Portfolio from "../site/Portfolio";
import Reviews from "../site/Reviews";
import Services from "../site/Services";
import SiteShell from "../site/SiteShell";
import Stats from "../site/Stats";

// Premium ₹3,999/-: Professional + enhanced hero and smooth animations
function PremiumTemplate({
  business, theme, showMap = true, animated = true
}) {
  return (
    <SiteShell
      tier="premium"
      business={business}
      theme={theme}
      animated={animated}
      menu={["about", "services", "portfolio", "gallery", "reviews"]}
    >
      <Hero variant="enhanced" />
      <Stats />
      <About />
      <Services />
      <Founder />
      <Portfolio />
      <Gallery />
      <Reviews showAverage />
      <Faq />
      <Contact showMap={showMap} />
    </SiteShell>
  );
}

export default PremiumTemplate;
