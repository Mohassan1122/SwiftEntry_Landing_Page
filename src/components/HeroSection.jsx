import React from 'react';
import Navbar from './Navbar.jsx';
// Import a placeholder image for the hero section, you can put it in 'public' folder
// For example, 'hero-mockup.png' could be a screenshot of the app on a laptop and phone.

const HeroSection = () => {
  return (
    <>
    <Navbar /> {/* Include the Navbar here */}
   <section
      className="hero-section text-white d-flex align-items-center"
      style={{
        background: "linear-gradient(135deg, #0a4eff, #032052)",
        minHeight: "100vh",
      }}
    >

      <div className="container text-center text-md-start py-5" data-aos="fade-up">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1 className="fw-bold display-4 mb-3">
              Seamless Visitor Management, Simplified
            </h1>
            <p className="lead mb-4">
              Transform your organization’s visitor experience with our secure, smart and engaging visitor management for modern workplaces.
            </p>
            <div className="d-flex flex-wrap justify-content-center justify-content-md-start">
              <input
                type="email"
                className="form-control w-auto me-2 mb-3"
                placeholder="Your email address"
              />
              <button className="btn btn-primary mb-3 px-4">Start Trial →</button>
            </div>
            <div className="d-flex flex-wrap justify-content-center justify-content-md-start mt-2">
              <button className="btn btn-outline-light me-2 mb-2">
                Start with Microsoft
              </button>
              <button className="btn btn-outline-light mb-2">
                Start with Google
              </button>
            </div>
            <p className="mt-3">or</p>
            <button className="btn btn-outline-light rounded-pill px-4">
              Book a Demo
            </button>
          </div>
          <div className="col-md-6 text-center mt-4 mt-md-0">
            <img
              src="https://placehold.co/500x300"
              alt="Dashboard mockup"
              className="img-fluid rounded shadow-lg"
            />
          </div>
        </div>
      </div>
      </section>
    </>
  );
};

export default HeroSection;
