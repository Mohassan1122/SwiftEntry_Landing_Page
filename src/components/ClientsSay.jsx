import React from "react";

const ClientsSay = () => {
  const testimonials = [
    {
      avatar: "https://via.placeholder.com/60x60/f0f0f0/808080?text=ME", // Placeholder avatar
      name: "Mrs. Eze",
      role: "Facility Manager",
      review:
        "SwiftEntry revolutionized our visitor management. The setup was seamless and our guests love the modern check-in process. Highly recommended!",
      stars: 5,
    },
    {
      avatar: "https://via.placeholder.com/60x60/f0f0f0/808080?text=MO", // Placeholder avatar
      name: "Michael Owen",
      role: "Security Director",
      review:
        "With SwiftEntry, we have complete visibility of who's in our building at all times. Enhanced security and peace of mind.",
      stars: 5,
    },
    {
      avatar: "https://via.placeholder.com/60x60/f0f0f0/808080?text=ED", // Placeholder avatar
      name: "Emma Davis",
      role: "Operation Manager",
      review:
        "Our visitor experience has significantly improved. We're optimized our reception process and reduced waiting times.",
      stars: 4,
    },
  ];

  return (
    <section className="what-our-clients-say-bg py-5 text-white">
      <div className="container py-5">
        <h2 className="text-center display-5 fw-bold mb-2">
          What Our <span className="text-primary-swiftentry">Clients Say</span>
        </h2>
        <p className="text-center lead mb-5">
          Trusted by organizations worldwide
        </p>

        <div className="row g-4">
          {testimonials.map((testimonial, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className="testimonial-card">
                <div className="d-flex align-items-center mb-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="avatar me-3"
                  />
                  <div>
                    <h5 className="mb-0 text-dark fw-bold">
                      {testimonial.name}
                    </h5>
                    <small className="text-muted">{testimonial.role}</small>
                  </div>
                </div>
                <p className="text-dark">{testimonial.review}</p>
                <div className="stars">{"⭐".repeat(testimonial.stars)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSay;
