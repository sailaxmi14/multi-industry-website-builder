import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";

import Modal from "../../ui/Modal";
import SafeImage from "../SafeImage";

const SWIPE = 45;

// Full-screen photo viewer: arrow keys, swipe, buttons and small pictures
function Lightbox({ photos, name, start, onClose }) {
  const [index, setIndex] = useState(start);
  const touch = useRef(0);
  const strip = useRef(null);
  const many = photos.length > 1;

  const move = (step) =>
    setIndex((current) => (current + step + photos.length) % photos.length);

  useEffect(() => {
    const onKey = (event) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];

      if (!step) return;

      event.preventDefault();
      setIndex((current) => (current + step + photos.length) % photos.length);
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [photos.length]);

  // Keep the small picture of the current photo in view
  useEffect(() => {
    strip.current?.children[index]?.scrollIntoView({
      block: "nearest", inline: "center"
    });
  }, [index]);

  return (
    <Modal
      size="full"
      className="site-dialog site-lightbox"
      label={`${name} photos`}
      onClose={onClose}
    >
      {(close) => (
        <>
          <header>
            <span aria-live="polite">{index + 1} / {photos.length}</span>
            <strong>{name}</strong>
            <button type="button" aria-label="Close photos" onClick={close}>
              <LuX aria-hidden="true" />
            </button>
          </header>

          <div
            className="lightbox-stage"
            onTouchStart={(event) => {
              touch.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              const moved = event.changedTouches[0].clientX - touch.current;

              if (many && Math.abs(moved) > SWIPE) move(moved < 0 ? 1 : -1);
            }}
          >
            {/* The key restarts the short fade for every photo */}
            <SafeImage
              key={index}
              src={photos[index]}
              alt={`${name} photo ${index + 1}`}
              fallback={<p>This photo could not be loaded.</p>}
            />

            {many && (
              <>
                <button
                  type="button"
                  className="is-previous"
                  aria-label="Previous photo"
                  onClick={() => move(-1)}
                >
                  <LuChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="is-next"
                  aria-label="Next photo"
                  onClick={() => move(1)}
                >
                  <LuChevronRight aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {many && (
            <div className="lightbox-strip" ref={strip}>
              {photos.map((photo, position) => (
                <button
                  type="button"
                  key={photo + position}
                  aria-label={`Photo ${position + 1}`}
                  aria-current={position === index ? "true" : undefined}
                  onClick={() => setIndex(position)}
                >
                  <SafeImage src={photo} alt="" />
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </Modal>
  );
}

export default Lightbox;
