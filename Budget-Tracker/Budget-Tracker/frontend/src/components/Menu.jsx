import React from "react";
import { Link } from "react-router-dom";
import "../styles/menu.css";
const Menu = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg fixed-top ">
        <div className="container-fluid">
          <button
            type="button"
            className="navbar-toggler  "
            data-bs-toggle="collapse"
            data-bs-target="#navbarTravelo"
            aria-controls="navbarTravelo"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon " variant="dark"></span>
          </button>
          <div className="collapse navbar-collapse " id="navbarTravelo">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  Transaction Form
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/list" className="nav-link">
                  Transaction List
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/summary" className="nav-link">
                  Transaction Summary
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/TransactionChart" className="nav-link">
                  Transaction Chart
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Menu;
