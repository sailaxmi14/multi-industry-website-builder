import { createElement } from "react";
import {
  PiBuildingsDuotone, PiCheckCircleDuotone, PiCloudDuotone, PiCodeDuotone,
  PiCoffeeDuotone, PiDatabaseDuotone, PiFirstAidKitDuotone, PiForkKnifeDuotone,
  PiHamburgerDuotone, PiHeartbeatDuotone, PiHospitalDuotone,
  PiHouseLineDuotone, PiKeyDuotone, PiLaptopDuotone, PiMapPinLineDuotone,
  PiPizzaDuotone, PiStethoscopeDuotone
} from "react-icons/pi";

import findServiceIcon from "./serviceIcons";

// Each industry theme in the database stores icon names. They are drawn here
// with one matching two-tone icon set.
const icons = {
  FaBuilding: PiBuildingsDuotone,
  FaCloud: PiCloudDuotone,
  FaCode: PiCodeDuotone,
  FaCoffee: PiCoffeeDuotone,
  FaDatabase: PiDatabaseDuotone,
  FaHamburger: PiHamburgerDuotone,
  FaHeartbeat: PiHeartbeatDuotone,
  FaHome: PiHouseLineDuotone,
  FaHospital: PiHospitalDuotone,
  FaKey: PiKeyDuotone,
  FaLaptopCode: PiLaptopDuotone,
  FaMapMarkerAlt: PiMapPinLineDuotone,
  FaPizzaSlice: PiPizzaDuotone,
  FaStethoscope: PiStethoscopeDuotone,
  FaUserMd: PiFirstAidKitDuotone,
  FaUtensils: PiForkKnifeDuotone
};

// service: name of a service, to pick an icon that fits it
function ThemeIcon({ theme, index = 0, service }) {
  const name = theme.icons[index % theme.icons.length];

  const icon =
    findServiceIcon(theme.layout, service) ||
    (Object.hasOwn(icons, name) ? icons[name] : PiCheckCircleDuotone);

  return createElement(icon, { "aria-hidden": true });
}

export default ThemeIcon;
