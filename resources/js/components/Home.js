import React from "react";

export default function Home() {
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
                <a className="nav-link active" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/about">
                  About Us
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/contact">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="hero-section py-5"
        style={{
          background: "linear-gradient(135deg, #e8f5e8 0%, #f8fffe 100%)",
        }}
      >
        <div className="container text-center">
          <h1 className="hero-title fw-bold mb-4" style={{ fontSize: "3rem" }}>
            Welcome to My TEST Website{" "}
            <span className="leaf-icon text-success opacity-75 fs-5">
              <i className="fas fa-leaf"></i>
            </span>
          </h1>

          <p className="hero-subtitle text-muted fs-5 mx-auto" style={{ maxWidth: "600px" }}>
            A simple and clean website built with React. Discover what we have to
            offer and get in touch with us.
          </p>

          <div className="mt-4">
            <a href="/about" className="btn-outline-custom border-2 border-success text-success px-4 py-2 rounded-2 fw-medium text-decoration-none d-inline-block mx-2">
              <i className="fas fa-info-circle"></i> Learn More
            </a>
            <a href="/contact" className="btn-primary-custom bg-success text-white px-4 py-2 rounded-2 fw-medium text-decoration-none d-inline-block mx-2">
              <i className="fas fa-envelope"></i> Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer text-center bg-dark text-white py-4 mt-5">
        <div className="container">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} My TEST Site
          </p>
        </div>
      </footer>
    </>
  );
}
