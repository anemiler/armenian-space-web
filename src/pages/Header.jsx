import React, { useContext } from "react";
import { Briefcase, LogIn, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { AuthContext } from "../context/AuthContext";
import '../styles/header.css';

export function Header() {
  const { user, logout } = useContext(AuthContext); // ✅ get user state
  const navigate = useNavigate();

  const navItems = [
    { id: "home", label: "Home", path: "/" },
    { id: "about", label: "About Us", path: "/about" },
    { id: "jobs", label: "Find Jobs", path: "/jobs" },
    { id: "post", label: "Post a Job", path: "/post" },
    { id: "contact", label: "Contact", path: "/contact" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="container">
        {/* Left: Logo */}
        <div className="header__left">
          <div className="logo">
            <Briefcase className="logo-icon" />
          </div>
          <div>
            <h1 className="site-title">Armenianspace</h1>
            <p className="site-tagline">Connect • Work • Grow</p>
          </div>
        </div>

        {/* Center: Navigation */}
        <nav className="nav">
          {navItems.map(({ id, label, path }) => (
            <NavLink
              key={id}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Auth buttons */}
        <div className="header__right">
          {user ? (
            <>
              {/* Dashboard / Profile Button */}
              <NavLink to="/dashboard">
                <Button size="sm" className="btn-user">
                  {user.name || user.email}
                </Button>
              </NavLink>

              {/* Logout Button */}
              <Button size="sm" className="btn-login" onClick={handleLogout}>
                <LogOut className="icon" />
                Logout
              </Button>
            </>
          ) : (
            <>
              {/* Login Button */}
              <NavLink to="/login">
                <Button variant="outline" size="sm" className="btn-login">
                  <LogIn className="icon" />
                  Login
                </Button>
              </NavLink>

              {/* Register Button */}
              <NavLink to="/register">
                <Button size="sm" className="btn-register">
                  Register
                </Button>
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
