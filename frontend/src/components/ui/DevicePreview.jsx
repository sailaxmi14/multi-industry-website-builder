import { useEffect, useRef, useState } from "react";
import { LuMonitor, LuSmartphone, LuTablet } from "react-icons/lu";

const widths = { desktop: 1280, tablet: 820, phone: 390 };

const icons = [
  ["desktop", "Computer", LuMonitor],
  ["tablet", "Tablet", LuTablet],
  ["phone", "Phone", LuSmartphone]
];

export function DeviceSwitch({ value, onChange }) {
  return (
    <div className="segments device-switch" role="group" aria-label="Screen size">
      {icons.map(([device, label, Icon]) => (
        <button
          key={device}
          type="button"
          aria-label={label}
          title={label}
          aria-pressed={device === value}
          onClick={() => onChange(device)}
        >
          <Icon aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

// A website at the real width of a device, scaled to fit the space there is.
// The page inside scrolls and works like the real one.
function DevicePreview({ device = "desktop", label, children }) {
  const box = useRef(null);
  const [size, setSize] = useState(null);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height
      })
    );

    observer.observe(box.current);

    return () => observer.disconnect();
  }, []);

  const scale = size ? Math.min(1, size.width / widths[device]) : 1;
  // A computer screen fills the space; phones and tablets keep their width
  const width = device === "desktop" && size
    ? Math.max(widths.desktop, size.width)
    : widths[device];

  return (
    <div className={`device-preview is-${device}`} ref={box}>
      {size && (
        <div
          className="device-screen"
          role="region"
          aria-label={label}
          tabIndex={0}
          style={{
            width,
            height: size.height / scale,
            transform: `scale(${scale})`,
            marginLeft: Math.max(0, (size.width - width * scale) / 2)
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default DevicePreview;
