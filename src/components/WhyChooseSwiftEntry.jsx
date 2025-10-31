import React from "react";

const WhyChooseSwiftEntry = () => {
  const reasons = [
    {
      icon: "https://via.placeholder.com/40x40/007bff/ffffff?text=❤️",
      title: "Engaging Experience",
      description:
        "Create a lasting first impression with beautifully intuitive interfaces that simplify every interaction. Engage visitors instantly, reflect your brand's professionalism, and deliver a seamless digital experience from start to finish.",
    },
    {
      icon: "https://via.placeholder.com/40x40/007bff/ffffff?text=🧠",
      title: "Smart Reinforcement",
      description:
        "Harness the power of AI-driven insights to enhance every aspect of visitor management. Monitor activity, predict patterns, and uncover opportunities for smarter decisions that streamline operations and elevate the visitor experience.",
    },
    {
      icon: "https://via.placeholder.com/40x40/007bff/ffffff?text=🌐",
      title: "All-in-One Platform",
      description:
        "Get everything you need in one powerful, comprehensive solution designed to simplify your entire workflow. From setup to analytics, manage, monitor, and optimize every process seamlessly without switching between multiple tools or platforms.",
    },
    {
      icon: "https://via.placeholder.com/40x40/007bff/ffffff?text=✅",
      title: "Proven Reliability",
      description:
        "Trusted by government institutions and leading businesses worldwide, our platform delivers enterprise-grade reliability, compliance, and performance. Experience the confidence that comes from using technology built for scale, security, and success.",
    },
  ];

  return (
    <section className="why-choose-swiftentry-bg py-5">
      <div className="container py-5">
        <h2 className="text-center display-5 fw-bold mb-5">
          Why Choose <span className="text-primary-swiftentry">SwiftEntry</span>{" "}
          ?
        </h2>
        <div className="row g-4">
          {reasons.map((reason, index) => (
            <div className="col-lg-6" key={index}>
              <div className="d-flex align-items-start feature-card">
                <img src={reason.icon} alt={reason.title} className="me-3" />
                <div>
                  <h5 className="fw-bold mb-2">{reason.title}</h5>
                  <p className="text-muted">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSwiftEntry;
