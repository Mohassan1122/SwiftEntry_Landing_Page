import React from "react";

const PowerfulFeatures = () => {
  const features = [
    {
      icon: "https://via.placeholder.com/40x40/007bff/ffffff?text=📱",
      title: "QR Code Check-in",
      description: "Quick and contactless visitor registration.",
    },
    {
      icon: "https://via.placeholder.com/40x40/007bff/ffffff?text=🖨️",
      title: "Badge Printing",
      description: "Instant visitor badges with photos",
    },
    {
      icon: "https://via.placeholder.com/40x40/007bff/ffffff?text=📲",
      title: "Mobile App",
      description: "Manage visitors on the go",
    },
    {
      icon: "https://via.placeholder.com/40x40/007bff/ffffff?text=📅",
      title: "Pre-Registration",
      description: "Schedule visits in advance",
    },
    {
      icon: "https://via.placeholder.com/40x40/007bff/ffffff?text=🛡️",
      title: "Security Screening",
      description: "Advance visitor verification",
    },
    {
      icon: "https://via.placeholder.com/40x40/007bff/ffffff?text=📈",
      title: "Analytics Dashboard",
      description: "Detailed visitor insights",
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container py-5">
        <h2 className="text-center display-5 fw-bold mb-2">
          Powerful <span className="text-primary-swiftentry">Features</span>
        </h2>
        <p className="text-center lead mb-5 text-muted">
          Everything you need for seamless visitor management
        </p>

        <div className="row g-4 text-center">
          {features.map((feature, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="icon mb-3"
                />
                <h5 className="fw-bold mb-2">{feature.title}</h5>
                <p className="text-muted">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PowerfulFeatures;
