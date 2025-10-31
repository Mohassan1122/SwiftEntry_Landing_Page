import React from "react";

const FAQs = () => {
  const faqItems = [
    {
      question: "What is SwiftEntry and how does it work?",
      answer:
        "SwiftEntry is a comprehensive visitor management solution that streamlines guest check-ins, enhances security, and provides real-time insights into visitor traffic. It works by digitizing the entire visitor process from pre-registration to check-out, leveraging web and mobile applications.",
    },
    {
      question: "How do visitors check in using SwiftEntry?",
      answer:
        "Visitors can check in using various methods including QR code scanning, self-service kiosks, or through assisted check-in by reception staff. Pre-registered visitors receive a QR code via email for quick access.",
    },
    {
      question: "Can SwiftEntry integrate with my existing tools or systems?",
      answer:
        "Yes, SwiftEntry is designed to integrate seamlessly with various existing systems such as CRM, HR, and access control systems to provide a unified experience and streamline your operations.",
    },
    {
      question: "Is SwiftEntry secure for handling visitor data?",
      answer:
        "Absolutely. SwiftEntry employs advanced security protocols, including data encryption, secure data storage, and compliance with privacy regulations like GDPR, to ensure all visitor data is handled securely and confidentially.",
    },
    {
      question:
        "Does SwiftEntry support multiple office locations or facilities?",
      answer:
        "Yes, SwiftEntry is scalable and can be deployed across multiple office locations or facilities, allowing centralized management and consistent visitor experience across your entire organization.",
    },
    {
      question: "Can I customize the check-in experience for my brand?",
      answer:
        "Yes, SwiftEntry offers extensive customization options, allowing you to brand the check-in interface, visitor badges, and communications to align perfectly with your company's identity.",
    },
  ];

  return (
    <section className="what-is-swiftentry-bg py-5 text-white">
      {" "}
      {/* Reusing background for consistency */}
      <div className="container py-5">
        <h2 className="text-center display-5 fw-bold mb-2">
          Frequently Asked{" "}
          <span className="text-primary-swiftentry">Questions</span>
        </h2>
        <p className="text-center lead mb-5 text-white-50">
          Everything you need to know before getting started.
        </p>

        <div className="accordion accordion-flush" id="faqAccordion">
          {faqItems.map((item, index) => (
            <div className="accordion-item" key={index}>
              <h2 className="accordion-header" id={`heading${index}`}>
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${index}`}
                  aria-expanded="false"
                  aria-controls={`collapse${index}`}
                >
                  {item.question}
                </button>
              </h2>
              <div
                id={`collapse${index}`}
                className="accordion-collapse collapse"
                aria-labelledby={`heading${index}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">{item.answer}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <h3 className="fw-bold mb-3">
            Do You Have More{" "}
            <span className="text-primary-swiftentry">Questions</span> ?
          </h3>
          <p className="lead text-white-50">
            <a
              href="#demo"
              className="text-primary-swiftentry text-decoration-none fw-bold"
            >
              Book a meeting or short demo
            </a>{" "}
            on SwiftEntry, let us discuss together your requirements and the
            possibilities within our visitor registration system.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQs;
