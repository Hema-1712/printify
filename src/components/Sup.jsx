import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



 

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'black' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        PRINTIFY
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Services</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
      
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-white d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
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

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

 
   
   <div className="container py-5">

      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Help & Support</h1>
        <p className="text-muted fs-5">
          Need assistance? We're here to help.
        </p>
      </div>

      <div className="row g-4">

        {/* FAQs */}
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="h5 fw-bold mb-3">Frequently Asked Questions</h3>

              <div className="accordion" id="faqAccordion">

                {/* Question 1 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq1"
                    >
                      How long does shipping take?
                    </button>
                  </h2>
                  <div id="faq1" className="accordion-collapse collapse show">
                    <div className="accordion-body text-muted">
                      Since we use Printify’s print-on-demand network, shipping
                      times vary by product and location. Most orders arrive
                      within 7–15 business days.
                    </div>
                  </div>
                </div>

                {/* Question 2 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq2"
                    >
                      What if my order arrives damaged?
                    </button>
                  </h2>
                  <div id="faq2" className="accordion-collapse collapse">
                    <div className="accordion-body text-muted">
                      Contact us within 7 days of delivery with a photo, and we
                      will request a replacement through our Printify supplier.
                    </div>
                  </div>
                </div>

                {/* Question 3 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq3"
                    >
                      Can I cancel or change my order?
                    </button>
                  </h2>
                  <div id="faq3" className="accordion-collapse collapse">
                    <div className="accordion-body text-muted">
                      Orders begin production quickly, so changes are only
                      possible within the first few hours. Contact us ASAP if
                      you need to modify your order.
                    </div>
                  </div>
                </div>

                {/* Question 4 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq4"
                    >
                      Do you accept returns?
                    </button>
                  </h2>
                  <div id="faq4" className="accordion-collapse collapse">
                    <div className="accordion-body text-muted">
                      Since items are made to order, we handle returns only for
                      defective or incorrect items. Contact support for help.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Support Sidebar */}
        <div className="col-md-4">

          {/* Contact Support */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Need More Help?</h5>
              <p className="text-muted">
                Our team is ready to assist you with any issues or questions.
              </p>
              <p className="mb-1"><strong>Email:</strong> support@printify.com</p>
              <p className="mb-1"><strong>Phone:</strong> 9488748528</p>
              <p className="mb-0"><strong>Response time:</strong> 24–48 hours</p>
            </div>
          </div>

          {/* Ticket Button */}
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h5 className="fw-bold mb-3">Submit a Support Ticket</h5>
              <p className="text-muted">
                Describe your issue and we’ll get back to you quickly.
              </p>
              <Link to="/contact"  className="btn btn-primary px-4">Open Ticket</Link>
            </div>
          </div>

        </div>
      </div>
    </div>
     
   {/* ===================== CALL TO ACTION ===================== */}
      <section className="py-5 text-center bg-warning text-white">
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to Start Your Print-On-Demand Business?</h2>
          <p className="mb-4">
            Launch your online brand today with zero upfront investment.
          </p>
          <button className="btn btn-primary px-4 py-2">Get Started Now</button>
        </div>
      </section>
    
    
     
  
    {/* Footer */}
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
  
  export default Sup;
  