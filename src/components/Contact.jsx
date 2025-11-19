import React, { useEffect, useState } from "react";
import "../assets/style/style.css";
import icon from "../assets/images/logo.png";
import { Link } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  // ---------------- CONTACT FORM ----------------
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleContactChange = (e) => {
    setContactData({ ...contactData, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been sent!");
    setContactData({ name: "", email: "", message: "" });
  };

  // ---------------- SUPPORT TICKET FORM ----------------
  const [ticketData, setTicketData] = useState({
    name: "",
    email: "",
    orderNumber: "",
    category: "",
    message: "",
  });

  const handleTicketChange = (e) => {
    setTicketData({ ...ticketData, [e.target.name]: e.target.value });
  };

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    alert("Support ticket submitted!");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: "black" }}
        data-aos="fade-right"
      >
        <div className="container-fluid">
          <Link
            className="navbar-brand text-white fw-bold d-flex align-items-center"
            to="/"
          >
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
            PRINTIFY
          </Link>

          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="mainNavbar"
          >
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-white">
                  Home
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/shop" className="nav-link text-white">
                  Our Services
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/about" className="nav-link text-white">
                  About Us
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/contact" className="nav-link text-white">
                  Get in Touch
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/sup" className="nav-link text-white">
                  Help & Support
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/signin" className="nav-link text-white">
                  Get Started
                </Link>
              </li>
               <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

              <li className="nav-item mx-2 py-2">
                <a href="tel:+919442482810" className="btn btn-success">
                  📞 Call Us: +91 9442482810
                </a>
              </li>
              <li className="nav-item mx-2">
                <Link className="btn btn-primary fw-bold px-3" to="/login">
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* CONTACT FORM SECTION */}
      <div className="container py-5">
        <div className="text-center mb-4">
          <h1 className="fw-bold">Contact Us</h1>
          <p className="text-muted fs-5">
            Have a question? We'd love to hear from you.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <h3 className="h5 fw-bold mb-3">Send us a message</h3>

                <form onSubmit={handleContactSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={contactData.name}
                      onChange={handleContactChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={contactData.email}
                      onChange={handleContactChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Message</label>
                    <textarea
                      name="message"
                      rows="5"
                      className="form-control"
                      value={contactData.message}
                      onChange={handleContactChange}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary px-4">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* CONTACT SIDEBAR */}
          <div className="col-md-4">
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="fw-bold mb-3">Contact Details</h5>
                <p className="text-muted mb-1">
                  <strong>Email:</strong> support@printify.com
                </p>
                <p className="text-muted mb-1">
                  <strong>Phone:</strong> 9488748528
                </p>
                <p className="text-muted">
                  <strong>Location:</strong> Worldwide (Print-on-demand)
                </p>
              </div>
               <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Business Hours</h5>
              <ul className="list-unstyled text-muted">
                <li>Mon–Fri: 9:00am – 6:00pm</li>
                <li>Saturday: 10:00am – 4:00pm</li>
                <li>Sunday: Closed</li>
              </ul>
            </div>
          </div>
            </div>
          </div>
        </div>

        {/* SUPPORT TICKET FORM */}
        <div className="container py-5" style={{ maxWidth: "700px" }}>
          <h1 className="fw-bold text-center mb-4">Open a Support Ticket</h1>
          <p className="text-muted text-center mb-4">
            Our team will respond within 24–48 hours.
          </p>

          <div className="card shadow-sm">
            <div className="card-body">
              <form onSubmit={handleTicketSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={ticketData.name}
                    onChange={handleTicketChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={ticketData.email}
                    onChange={handleTicketChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Order Number (optional)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    name="orderNumber"
                    value={ticketData.orderNumber}
                    onChange={handleTicketChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Issue Category
                  </label>
                  <select
                    className="form-select"
                    name="category"
                    value={ticketData.category}
                    onChange={handleTicketChange}
                    required
                  >
                    <option value="">Select an issue</option>
                    <option value="shipping">Shipping Delay</option>
                    <option value="damaged">Damaged Item</option>
                    <option value="wrong-item">Wrong Item Received</option>
                    <option value="billing">Billing Issue</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Describe Your Issue
                  </label>
                  <textarea
                    className="form-control"
                    name="message"
                    rows="5"
                    value={ticketData.message}
                    onChange={handleTicketChange}
                    required
                  ></textarea>
                </div>

                <button className="btn btn-primary w-100 py-2">
                  Submit Ticket
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               PRINTIFY
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
              <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> PRINTIFY &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    
  );
}

export default Contact;
