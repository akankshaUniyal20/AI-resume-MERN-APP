import React, { useState } from "react";
import { FaUserCircle, FaChevronDown, FaSignOutAlt } from "react-icons/fa";

import { FiSettings } from "react-icons/fi";
import { MdOutlinePersonOutline } from "react-icons/md";
import { RiRobot2Line } from "react-icons/ri";
import { Link } from "react-router-dom";

import { useAuth } from "../../auth/hooks/useAuth";
import "../style/dashboardHeader.scss";

interface User {
  username?: string;
}

interface UseAuthType {
  loading: boolean;
  user: User | null;
  handleLogout: () => void;
}

const DashboardHeader = (): React.ReactElement => {
  const [open, setOpen] = useState<boolean>(false);

  const { loading, user, handleLogout } = useAuth() as UseAuthType;

  if (loading) {
    console.log("Loading user data...");

    return (
      <main>
        <h1>Loading.......</h1>
      </main>
    );
  }

  return (
    <header className="dashboard-header">
      {/* Logo */}
      <Link to="/" className="dashboard-logo">
        <RiRobot2Line className="logo-icon" />

        <h1>
          Interview <span>AI</span>
        </h1>
      </Link>

      {/* User Profile */}
      <div className="dashboard-user-menu">
        <button onClick={() => setOpen(!open)} className="dashboard-user-btn">
          <FaUserCircle className="user-icon" />

          <span className="user-name">{user?.username || "John Doe"}</span>

          <FaChevronDown className="arrow-icon" />
        </button>

        {/* Dropdown */}
        {open && (
          <div className="dashboard-dropdown">
            <button className="dashboard-dropdown-item">
              <MdOutlinePersonOutline />
              Profile
            </button>

            <button className="dashboard-dropdown-item">
              <FiSettings />
              Settings
            </button>

            <div className="dashboard-divider" />

            <button
              onClick={handleLogout}
              className="dashboard-dropdown-item logout"
            >
              <FaSignOutAlt />
              Log Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default DashboardHeader;
