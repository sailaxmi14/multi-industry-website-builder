import { useState } from "react";
import { LuArrowUpRight, LuX } from "react-icons/lu";

import Modal from "../../ui/Modal";
import SafeImage from "../SafeImage";
import ThemeIcon from "../ThemeIcon";
import Section from "./Section";
import ShowAll from "./ShowAll";
import { useSite } from "./siteContext";

const FIRST = 6;

function Portfolio() {
  const { site, theme } = useSite();
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState(null);

  if (!site.portfolio.length) return null;

  const hasPhotos = site.portfolio.some((project) => project.image);
  const projects = showAll ? site.portfolio : site.portfolio.slice(0, FIRST);

  return (
    <Section id="portfolio" title={theme.portfolioTitle}>
      <div
        className={`site-projects${hasPhotos ? "" : " has-no-photos"}`}
        data-count={projects.length}
      >
        {projects.map((project, index) => (
          <article className="project" key={index}>
            <ProjectPhoto project={project} index={index} />
            <h3>
              {/* Covers the whole card */}
              <button type="button" onClick={() => setOpen({ project, index })}>
                {project.title}
                <LuArrowUpRight aria-hidden="true" />
              </button>
            </h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>

      {projects.length < site.portfolio.length && (
        <ShowAll onClick={() => setShowAll(true)}>
          Show all {site.portfolio.length} projects
        </ShowAll>
      )}

      {open && <ProjectWindow {...open} onClose={() => setOpen(null)} />}
    </Section>
  );
}

function ProjectPhoto({ project, index }) {
  const { theme } = useSite();

  return (
    <div className="project-photo">
      <SafeImage
        src={project.image}
        alt=""
        fallback={<ThemeIcon theme={theme} index={index} />}
      />
    </div>
  );
}

// The full story of one project in a pop-up
function ProjectWindow({ project, index, onClose }) {
  const { goTo, theme } = useSite();

  return (
    <Modal
      size="medium"
      className="site-dialog project-window"
      label={project.title}
      onClose={onClose}
    >
      {(close) => (
        <>
          <button
            type="button"
            className="dialog-close"
            aria-label="Close"
            onClick={close}
          >
            <LuX aria-hidden="true" />
          </button>

          <ProjectPhoto project={project} index={index} />

          <div className="dialog-text">
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <button
              type="button"
              className="site-button"
              onClick={() => {
                close();
                setTimeout(() => goTo("contact"), 200);
              }}
            >
              {theme.callToAction}
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}

export default Portfolio;
