import SafeImage from "../SafeImage";
import Section from "./Section";
import { useSite } from "./siteContext";

function Founder() {
  const { name, designation, bio, photo } = useSite().site.founder;

  if (!name && !bio && !photo) return null;

  return (
    <Section id="founder">
      <div className="site-founder">
        <SafeImage
          src={photo}
          alt={name || "Founder"}
          className="founder-photo"
        />

        <div className="founder-text">
          <h2>About the Founder</h2>
          {bio && <p className="founder-bio">{bio}</p>}
          {name && <h3>{name}</h3>}
          {designation && <p className="founder-role">{designation}</p>}
        </div>
      </div>
    </Section>
  );
}

export default Founder;
