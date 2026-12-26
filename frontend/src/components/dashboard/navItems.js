import {
  LuCircleHelp, LuGlobe, LuLayoutDashboard, LuReceipt, LuSettings2
} from "react-icons/lu";

// Pages of the dashboard, in the order of the menu
export const workPages = [
  { to: "/dashboard", label: "Dashboard", Icon: LuLayoutDashboard },
  { to: "/websites", label: "My Websites", Icon: LuGlobe },
  { to: "/billing", label: "Billing", Icon: LuReceipt },
  { to: "/settings", label: "Settings", Icon: LuSettings2 },
  { to: "/help", label: "Help Centre", Icon: LuCircleHelp }
];
