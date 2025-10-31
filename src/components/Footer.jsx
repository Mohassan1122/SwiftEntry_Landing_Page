import React from "react";

const Footer = () => {
  return (
    <footer className="footer-bg py-5 text-white">
      <div className="container">
        <div className="row">
          {/* Brand and Social */}
          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
            <h4 className="fw-bold mb-3">SwiftEntry</h4>
            <p className="text-white-50">
              Revolutionizing visitor management with secure, and user-friendly
              solutions.
            </p>
            <div className="d-flex social-icons mt-4">
              <a href="#" className="text-white me-3 fs-5">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-white me-3 fs-5">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="text-white me-3 fs-5">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="text-white me-3 fs-5">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h5 className="fw-bold mb-3">Company</h5>
            <ul className="list-unstyled text-white-50">
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  About Us
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  Careers
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  Blog
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h5 className="fw-bold mb-3">Support</h5>
            <ul className="list-unstyled text-white-50">
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  FAQs
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  Contact Us
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  How it works
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  Feedback
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h5 className="fw-bold mb-3">Legal</h5>
            <ul className="list-unstyled text-white-50">
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  Privacy Policy
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  Terms of Service
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  Cookie Policy
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white-50 text-decoration-none">
                  Terms and Condition
                </a>
              </li>
            </ul>
          </div>
        </div>
        <hr className="my-4 border-secondary" />
        <div className="text-center text-white-50">
          <p>
            &copy; {new Date().getFullYear()} SwiftEntry. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
