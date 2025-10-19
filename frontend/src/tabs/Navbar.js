import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Navbar.css";

export default function Navbar({ user, setUser }) {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    { name: "home", path: "/" },
    { name: "itinerary", path: "/itinerary" },
    { name: "suggested", path: "/suggested" },
  
    { name: "contact", path: "/contact" },
    { name: "about", path: "/about" },
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userInfo = localStorage.getItem("user");
    if (token && userInfo && !user) {
      setUser(JSON.parse(userInfo));
    }
  }, [location, setUser, user]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
      <div className="container" style={{ maxWidth: "1200px", width: "100%" }}>
        <Link
          className="navbar-brand navbar-brand-custom fw-bold fs-4"
          to="/"
        >
          <i className="bi bi-globe-americas me-2" style={{ color: "#007bff" }}></i>
          GlobeTrek
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-3">
            {tabs.map((tab) => (
              <li className="nav-item mx-2" key={tab.name}>
                <Link
                  to={tab.path}
                  className={`nav-link text-capitalize ${
                    location.pathname === tab.path ? "active-tab fw-bold" : ""
                  }`}
                >
                  {tab.name === "suggested" ? "Suggested Trips" : tab.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* User Section */}
          <div className="d-flex align-items-center">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="nav-link text-primary fw-semibold mx-2"
                >
                  Login
                </Link>
                <span className="mx-1 nav-link fw-semibold">or</span>
                <Link
                  to="/signup"
                  className="nav-link text-primary fw-semibold mx-2"
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="dropdown">
                <button
                  className="btn d-flex align-items-center"
                  type="button"
                  data-bs-toggle="dropdown"
                  style={{ gap: "8px" }}
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt="Profile"
                      className="rounded-circle"
                      style={{ width: "36px", height: "36px", objectFit: "cover" }}
                    />
                  ) : (
                    <i
                      className="bi bi-person-circle fs-3"
                      style={{ color: "#bfbfbf" }} 
                    ></i>
                  )}
                  <span
                    style={{
                      color: "#212529", 
                      fontWeight: "400",
                    }}
                  >
                    {user.name}
                  </span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end p-3">
                  <li>
                    <p className="mb-1">
                      <strong>Name:</strong> {user.name}
                    </p>
                  </li>
                  <li>
                    <p className="mb-2">
                      <strong>Email:</strong> {user.email}
                    </p>
                  </li>
                  <li>
                    <button
                      className="btn btn-danger w-100"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
