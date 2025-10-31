import React from "react";
// Placeholder images for phones
// You can use a single image like: 'phone-mockups.png' in the public folder

const WhatIsSwiftEntry = () => {
  const features = [
    {
      icon: "https://via.placeholder.com/30x30/007bff/ffffff?text=🔒",
      title: "Secure Access",
      description: "Advanced security protocols",
    },
    {
      icon: "https://via.placeholder.com/30x30/dc3545/ffffff?text=🔔",
      title: "Smart Notifications",
      description: "Real-time alerts and updates",
    },
    {
      icon: "https://via.placeholder.com/30x30/28a745/ffffff?text=📊",
      title: "Real-Time Analysis",
      description: "Comprehensive reporting",
    },
  ];

  return (
    <section className="what-is-swiftentry-bg py-5 text-white">
      <div className="container py-5">
        <h2 className="display-5 fw-bold mb-4 text-center text-lg-start">
          What is <span className="text-primary-swiftentry">SwiftEntry</span>?
        </h2>
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <p className="lead mb-4">
              <strong className="fw-bold">SwiftEntry</strong> is a comprehensive
              visitor management solution that modernizes the way organizations
              handle guest check-ins, security protocols, and visitor
              experiences.
            </p>
            <div className="d-grid gap-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="card bg-transparent text-white border border-secondary rounded-3 p-3 shadow-sm"
                >
                  <div className="d-flex align-items-center">
                    <img
                      src={feature.icon}
                      alt={feature.title}
                      className="me-3"
                      style={{ height: "30px", width: "30px" }}
                    />
                    <div>
                      <h5 className="mb-0 fw-bold">{feature.title}</h5>
                      <small>{feature.description}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6 text-center mt-5">
            {/* Placeholder for the two phone mockups */}
            <img
              src="https://via.placeholder.com/700x400/0d1e4d/ffffff?text=Two+Phone+Mockups"
              className="img-fluid-responsive rounded shadow-lg"
              alt="SwiftEntry Mobile App"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsSwiftEntry;
