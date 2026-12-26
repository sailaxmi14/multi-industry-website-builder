import {
  LuCircleHelp, LuLogOut, LuReceipt, LuSettings2
} from "react-icons/lu";
import { NavLink } from "react-router-dom";

import Avatar from "../ui/Avatar";
import Modal from "../ui/Modal";

// Account actions opened from the bottom bar on phones
function MoreMenu({ user, onLogout, onClose }) {
  return (
    <Modal
      title={user?.name || "My account"}
      text={user?.email}
      icon={<Avatar name={user?.name} />}
      className="more-menu"
      onClose={onClose}
    >
      <nav aria-label="Account and navigation">
        <NavLink to="/billing" onClick={onClose}>
          <LuReceipt aria-hidden="true" /> Billing
        </NavLink>
        <NavLink to="/settings" onClick={onClose}>
          <LuSettings2 aria-hidden="true" /> Settings
        </NavLink>
        <NavLink to="/help" onClick={onClose}>
          <LuCircleHelp aria-hidden="true" /> Help Centre
        </NavLink>
        <button type="button" onClick={onLogout}>
          <LuLogOut aria-hidden="true" /> Logout
        </button>
      </nav>
    </Modal>
  );
}

export default MoreMenu;
