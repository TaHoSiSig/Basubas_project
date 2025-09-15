import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Handle form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Fake form submit (replace with API call if needed)
  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    let newErrors = {};
    if (!form.name) newErrors.name = "Name is required.";
    if (!form.email) newErrors.email = "Email is required.";
    if (!form.message) newErrors.message = "Message is required.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Your message has been sent successfully!");
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
        <div className="container">
          <a className="navbar-brand fw-bold text-success fs-4" href="/">
            <i className="fas fa-leaf"></i> My TEST Site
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
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/about">
                  About Us
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="/contact">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Contact Section */}
      <section
        className="contact-section py-5"
        style={{
          background: "linear-gradient(135deg, #e8f5e8 0%, #f8fffe 100%)",
          minHeight: "calc(100vh - 200px)",
        }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8">
              <div className="contact-card bg-white rounded-4 shadow-lg p-4">
                <div className="text-center mb-4">
                  <h2 className="contact-title fw-bold mb-2">
                    Get In Touch{" "}
                    <span className="leaf-icon text-success opacity-75 fs-5">
                      <i className="fas fa-leaf"></i>
                    </span>
                  </h2>
                  <p className="contact-subtitle text-muted">
                    We&apos;d love to hear from you. Send us a message and
                    we&apos;ll respond as soon as possible.
                  </p>
                </div>

                {/* Success Message */}
                {success && (
                  <div className="alert alert-success d-flex align-items-center">
                    <i className="fas fa-check-circle me-2"></i> {success}
                  </div>
                )}

                {/* Contact Form */}
                <form onSubmit={handleSubmit}>
                  {/* Name */}
                  <div className="mb-3">
                    <label className="form-label fw-medium">
                      <i className="fas fa-user"></i> Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      className={`form-control ${
                        errors.name ? "is-invalid" : ""
                      }`}
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name}</div>
                    )}
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label className="form-label fw-medium">
                      <i className="fas fa-envelope"></i> Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      className={`form-control ${
                        errors.email ? "is-invalid" : ""
                      }`}
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>

                  {/* Message */}
                  <div className="mb-4">
                    <label className="form-label fw-medium">
                      <i className="fas fa-comment"></i> Message
                    </label>
                    <textarea
                      name="message"
                      rows="5"
                      className={`form-control ${
                        errors.message ? "is-invalid" : ""
                      }`}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Type your message here"
                    />
                    {errors.message && (
                      <div className="invalid-feedback">{errors.message}</div>
                    )}
                  </div>

                  <button type="submit" className="btn btn-submit text-white">
                    <i className="fas fa-paper-plane"></i> Send Message
                  </button>
                </form>

                {/* Back Link */}
                <div className="text-center mt-4">
                  <a href="/" className="back-link text-muted fw-medium">
                    <i className="fas fa-arrow-left"></i> Back to Home
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer text-center bg-dark text-white py-4">
        <div className="container">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} My TEST Site
          </p>
        </div>
      </footer>
    </>
  );
}
