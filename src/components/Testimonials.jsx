import React from "react";

export default function Testimonials() {
  return (
    <section className="py-5 text-white" style={{ background: "#0a4eff" }}>
      <div className="container text-center">
        <h2 className="fw-bold mb-4">What Our Clients Say</h2>
        <div className="row g-4">
          {[1, 2, 3].map((n) => (
            <div className="col-md-4" key={n}>
              <div className="card border-0 p-4 shadow-sm h-100">
                <p className="text-dark">
                  “SwiftEntry has transformed our visitor experience. Easy
                  setup, and powerful analytics!”
                </p>
                <h6 className="fw-bold text-primary mb-0">Client {n}</h6>
                <small className="text-muted">★★★★★</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
