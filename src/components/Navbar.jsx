import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-transparent nav-fixed px-4">
      <a className="navbar-brand" href="#">
        SwiftEntry
      </a>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="#">
              Home
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#features">
              Features
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#pricing">
              Pricing
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#contact">
              Contact
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#faqs">
              FAQs
            </a>
          </li>
        </ul>
        <div className="d-flex">
          <button className="btn btn-link text-white text-decoration-none me-2">
            Sign In
          </button>
          <button className="btn btn-swiftentry-primary px-4">
            FREE TRIAL
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
