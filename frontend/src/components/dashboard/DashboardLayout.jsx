import { Suspense, useState } from "react";
import {
  LuEllipsis, LuGlobe, LuHouse, LuLogOut, LuPlus
} from "react-icons/lu";
import {
  Link, NavLink, Outlet, useNavigate
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import Brand from "../Brand";
import Avatar from "../ui/Avatar";
import MoreMenu from "./MoreMenu";
import { workPages } from "./navItems";
import PageSkeleton from "./PageSkeleton";

import "../../assets/styles/dashboard/layout.css";
import "../../assets/styles/dashboard/pages.css";
import "../../assets/styles/dashboard/checkout.css";

function MenuLinks({ pages }) {
  return pages.map(({ to, label, Icon }) => (
    <NavLink key={to} to={to}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
    </NavLink>
  ));
}

// Sidebar on wide screens, bar along the bottom on phones and tablets
function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [moreOpen, setMoreOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="shell">
      <aside className="sidebar">
        <Brand to="/dashboard" onDark />

        <Link className="btn btn-primary sidebar-create" to="/business-form">
          <LuPlus aria-hidden="true" /> Create Website
        </Link>

        <nav aria-label="Dashboard">
          <MenuLinks pages={workPages} />
        </nav>

        <div className="sidebar-user">
          <Avatar name={user?.name} />
          <span>
            <strong>{user?.name || "My account"}</strong>
            {user?.email && <span title={user.email}>{user.email}</span>}
          </span>
          <button type="button" title="Logout" onClick={handleLogout}>
            <LuLogOut aria-hidden="true" />
            <span className="visually-hidden">Logout</span>
          </button>
        </div>
      </aside>

      <div className="shell-body">
        <header className="topbar">
          <Brand to="/dashboard" />
        </header>

        <main className="shell-main">
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
      </div>

      <nav className="bottom-bar" aria-label="Main pages">
        <NavLink to="/dashboard"><LuHouse aria-hidden="true" /> Home</NavLink>
        <NavLink to="/websites"><LuGlobe aria-hidden="true" /> Websites</NavLink>
        <Link className="bottom-create" to="/business-form" aria-label="Create Website">
          <LuPlus aria-hidden="true" />
        </Link>
        <button type="button" onClick={() => setMoreOpen(true)}>
          <LuEllipsis aria-hidden="true" /> More
        </button>
      </nav>

      {moreOpen && (
        <MoreMenu
          user={user}
          onLogout={handleLogout}
          onClose={() => setMoreOpen(false)}
        />
      )}
    </div>
  );
}

export default DashboardLayout;
