import React from "react";
import "./Header.css";

import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

const Header = () => {
  return (
    <header className="navbar">
      <div className="nav-left">
        <div className="logo">NETFLIX</div>

        <nav className="nav-links">
          <a href="/" className="active">
            Home
          </a>
          <a href="/tv-shows">TV Shows</a>
          <a href="/movies">Movies</a>
          <a href="/popular">New & Popular</a>
          <a href="/my-list">My List</a>
          <a href="/languages">Browse by Languages</a>
        </nav>
      </div>

      <div className="nav-right">
        <button className="nav-icon">
          <SearchIcon />
        </button>

        <a href="/kids" className="kids">
          Kids
        </a>

        <button className="nav-icon notification-btn">
          <NotificationsIcon />
          <span className="notification-badge">2</span>
        </button>

        <div className="profile">
          <AccountCircleIcon className="profile-icon" />
          <ArrowDropDownIcon className="arrow-icon" />

          <div className="profile-dropdown">
            <a href="/manage-profiles">Manage Profiles</a>
            <a href="/account">Account</a>
            <a href="/help">Help Center</a>
            <hr />
            <a href="/logout">Sign Out of Netflix</a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
