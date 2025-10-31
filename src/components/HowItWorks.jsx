import React from "react";

const HowItWorks = () => {
  const steps = [
    {
      icon: "https://via.placeholder.com/50x50/007bff/ffffff?text=🙋", // Placeholder icon
      title: "Sign Up & Setup",
      description:
        "Create your account and set up your dashboard preferences. Customize access levels, roles, and visitor management options to match your organization's workflow from the very beginning.",
    },
    {
      icon: "https://via.placeholder.com/50x50/007bff/ffffff?text=⚙️", // Placeholder icon
      title: "Configure & Customize",
      description:
        "Tailor the system to your unique needs - define entry rules, set notification triggers, brand your interface, and integrate with existing tools for a seamless experience.",
    },
    {
      icon: "https://via.placeholder.com/50x50/007bff/ffffff?text=🚀", // Placeholder icon
      title: "Deploy & Launch",
      description:
        "Roll out the system across your facilities or platforms. Invite team members, connect devices, and start welcoming visitors with a sleek, automated process that reflects your brand.",
    },
    {
      icon: "https://via.placeholder.com/50x50/007bff/ffffff?text=📈", // Placeholder icon
      title: "Track & Optimize",
      description:
        "View real-time insights on visitor flow, user activity, and system performance. Use data-driven analytics to refine your operations and continuously improve efficiency.",
    },
  ];

  return (
    <section className="py-5 swiftentry-works-bg text-dark">
      <div className="container py-5">
        <h2 className="text-center display-5 fw-bold mb-5">
          How <span className="text-primary-swiftentry">SwiftEntry</span> Works
        </h2>
        <p className="text-center text-muted mb-5 lead">
          Your journey from setup to success is designed to be{" "}
          <strong className="fw-bold">
            effortless, guided, and transparent
          </strong>
          . Our system takes you through a simple yet powerful four-step
          process, from the moment you sign up to the point where you're
          optimizing performance with{" "}
          <strong className="fw-bold">real-time insights</strong>.
        </p>

        <div className="row g-4 text-center">
          {steps.map((step, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <img src={step.icon} alt={step.title} className="icon mb-3" />
                <h5 className="fw-bold mb-3">{step.title}</h5>
                <p className="text-muted">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
