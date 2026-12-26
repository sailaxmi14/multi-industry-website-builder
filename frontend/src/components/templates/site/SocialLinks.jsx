import {
  PiFacebookLogoFill, PiGlobeSimple, PiInstagramLogoFill, PiLinkedinLogoFill
} from "react-icons/pi";

import { useSite } from "./siteContext";

const networks = {
  website: ["Website", PiGlobeSimple],
  instagram: ["Instagram", PiInstagramLogoFill],
  facebook: ["Facebook", PiFacebookLogoFill],
  linkedin: ["LinkedIn", PiLinkedinLogoFill]
};

function SocialLinks() {
  const { socials } = useSite().site.contact;

  if (!socials.length) return null;

  return (
    <div className="site-social">
      {socials.map(({ network, url }) => {
        const [label, Icon] = networks[network];

        return (
          <a
            key={network}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
          >
            <Icon aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

export default SocialLinks;
