import {
  LuCirclePause, LuEllipsisVertical, LuPower, LuSettings2, LuShare2, LuTrash2
} from "react-icons/lu";
import { Link } from "react-router-dom";

import { siteState } from "../../utils/siteState";
import Popover from "../ui/Popover";

// The "⋮" menu of a website: everything beyond viewing and editing
function SiteMenu({ website, act, showManage = true }) {
  const state = siteState(website);

  return (
    <Popover
      label={`More options for ${website.companyName}`}
      className="btn btn-outline-primary icon-button"
      panelClass="menu-panel"
      trigger={<LuEllipsisVertical aria-hidden="true" />}
    >
      {(close) => {
        const choose = (action) => () => {
          close();
          act(action, website);
        };

        return (
          <>
            {showManage && (
              <Link to={`/websites/${website.id}`}>
                <LuSettings2 aria-hidden="true" /> Manage Website
              </Link>
            )}
            {state === "live" && (
              <button type="button" onClick={choose("share")}>
                <LuShare2 aria-hidden="true" /> Share & QR Code
              </button>
            )}
            {state !== "draft" && (
              <button type="button" onClick={choose("visibility")}>
                {state === "live"
                  ? <><LuCirclePause aria-hidden="true" /> Take Offline</>
                  : <><LuPower aria-hidden="true" /> Bring Online</>}
              </button>
            )}
            <button
              type="button"
              className="is-danger"
              onClick={choose("remove")}
            >
              <LuTrash2 aria-hidden="true" /> Delete
            </button>
          </>
        );
      }}
    </Popover>
  );
}

export default SiteMenu;
