import { LuLock } from "react-icons/lu";

export function BrowserFrame({ address, className = "", children }) {
  return (
    <div className={`browser-frame ${className}`}>
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots"><i /><i /><i /></span>
        <span className="browser-address">
          <LuLock /> <span>{address}</span>
        </span>
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({ className = "", children }) {
  return <div className={`phone-frame ${className}`}>{children}</div>;
}
