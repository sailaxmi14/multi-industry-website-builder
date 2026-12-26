import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { LuCopy, LuDownload, LuMail, LuShare2 } from "react-icons/lu";
import { toast } from "react-toastify";

import { mailLink } from "../../utils/contactLinks";
import { downloadFile } from "../../utils/downloadFile";
import { copyLink, siteAddress, siteUrl } from "../../utils/format";
import Modal from "../ui/Modal";
import QrCode, { drawQrPicture } from "../ui/QrCode";

const channels = (url, name) => {
  const text = `Visit the ${name} website: ${url}`;
  const address = encodeURIComponent(url);

  return [
    ["WhatsApp", FaWhatsapp, `https://wa.me/?text=${encodeURIComponent(text)}`],
    ["Email", LuMail, mailLink("", `${name} website`, text)],
    ["Facebook", FaFacebookF,
      `https://www.facebook.com/sharer/sharer.php?u=${address}`],
    ["LinkedIn", FaLinkedinIn,
      `https://www.linkedin.com/sharing/share-offsite/?url=${address}`]
  ];
};

export function ShareButtons({ website }) {
  const url = siteUrl(website.slug);

  return (
    <div className="share-buttons">
      {channels(url, website.companyName).map(([label, Icon, href]) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer">
          <i className={`is-${label.toLowerCase()}`}><Icon aria-hidden="true" /></i>
          {label}
        </a>
      ))}
      {navigator.share && (
        <button
          type="button"
          onClick={() =>
            navigator.share({ title: website.companyName, url }).catch(() => {})
          }
        >
          <i><LuShare2 aria-hidden="true" /></i>
          More
        </button>
      )}
    </div>
  );
}

export function LiveLink({ website }) {
  return (
    <div className="live-link">
      <a
        href={siteUrl(website.slug)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {siteAddress(website.slug)}
      </a>
      <button type="button" onClick={() => copyLink(website.slug)}>
        <LuCopy aria-hidden="true" /> Copy Link
      </button>
    </div>
  );
}

export function QrCard({ website }) {
  const url = siteUrl(website.slug);

  const download = async () => {
    try {
      const picture = await drawQrPicture({
        text: url,
        title: website.companyName,
        address: siteAddress(website.slug)
      });

      downloadFile(picture, `${website.slug}-qr-code.png`);
    } catch {
      toast.error("The QR code could not be downloaded.");
    }
  };

  return (
    <figure className="qr-card">
      <QrCode text={url} label={`QR code that opens ${website.companyName}`} />
      <figcaption>Scan to open the website</figcaption>
      <button
        type="button"
        className="btn btn-outline-primary btn-sm"
        onClick={download}
      >
        <LuDownload aria-hidden="true" /> Download QR Code
      </button>
    </figure>
  );
}

function ShareModal({ website, onClose }) {
  return (
    <Modal
      size="medium"
      icon={<LuShare2 aria-hidden="true" />}
      title={`Share ${website.companyName}`}
      text="Send the link, or print the QR code for your counter, menu or visiting card."
      onClose={onClose}
    >
      <div className="share-layout">
        <QrCard website={website} />

        <div>
          <h3>Website link</h3>
          <LiveLink website={website} />
          <h3>Share on</h3>
          <ShareButtons website={website} />
        </div>
      </div>
    </Modal>
  );
}

export default ShareModal;
