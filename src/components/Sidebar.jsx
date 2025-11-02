import React, { useState } from "react";

import { NavLink } from "react-router-dom";
import { House, FileText, Layers } from "lucide-react"; // icons

const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState(true);

  return (
    <div
      className="d-flex flex-column bg-white border-end vh-100"
      style={{ width: "250px", position: "fixed" }}
    >
      {/* Logo */}
      <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
        <div className="d-flex align-items-center">
          <span className="fw-bold fs-4" style={{color:'#6F42C1'}}>Appointment Booking System</span>
        </div>
        <i className="bi bi-grid fs-5"></i>
      </div>

      {/* Navigation */}
      <ul className="nav flex-column mt-3">
        {/* Simple Page Dropdown */}
        <li className="nav-item">
          <button
            className="btn btn-toggle align-items-center rounded collapsed w-100 text-start px-3"
            onClick={() => setOpenMenu(!openMenu)}
            style={{
              backgroundColor: openMenu ? "#f8f9fa" : "transparent",
              color: "#6f42c1",
              fontWeight: "500",
            }}
          >
            <House size={16} className="me-2" />
            Appointment{" "}
            <span className="badge bg-light text-primary ms-2">2</span>
          </button>

          {openMenu && (
            <ul className="btn-toggle-nav list-unstyled fw-normal pb-1 small ms-4">
              <li>
                <NavLink
                  to="/"
                  className="nav-link text-secondary ps-3"
                  style={({ isActive }) => ({
                    fontWeight: isActive ? "bold" : "normal",
                  })}
                >
                 Appointment Booking
                </NavLink>
              </li>
              <li>
                <NavLink to="/second" className="nav-link text-secondary ps-3"
                 style={({ isActive }) => ({
                    fontWeight: isActive ? "bold" : "normal",
                  })}>
                Appointment History
                </NavLink>
              </li>
            </ul>
          )}
        </li>

        {/* Single Page */}
        <li className="nav-item mt-2">
          <NavLink
            to="/single"
            className="nav-link d-flex align-items-center text-secondary px-3"
          >
            <Layers size={16} className="me-2" />
            About
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
