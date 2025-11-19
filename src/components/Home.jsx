import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import icon1 from '../assets/images/h.avif';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/h1.avif';
import img2 from '../assets/images/h2.avif';
import img3 from '../assets/images/h3.jpg';

function  Home() {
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

 
   
  
     
   
    <div>

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="bg-light py-5">
        <div className="container py-5">
          <div className="row g-100 align-items-center">
            
            <div className="col-md-6">
              <h1 className="display-4 fw-bold">
                Print-On-Demand Made Simple
              </h1>
              <p className="lead mt-3">
                Create, customize, and ship products worldwide — without holding inventory.  
                Our print-on-demand service handles printing, packing, and delivery for you.
              </p>
              <button className="btn btn-primary btn-lg mt-3">
                Start Your Store
              </button>
            </div>

            <div className="col-md-6 py-2 text-center">
              <img
                src={icon1}
                alt="Print On Demand"
                className="img-fluid rounded shadow"
              />
            </div>

          </div>
        </div>
      </section>

      {/* ---------------- CATEGORIES ---------------- */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Popular Product Categories</h2>
          <div className="row g-4">
            
            <div className="col-md-4">
              <div className="card shadow-sm h-100">
                <img src={img1} className="img-fluid" alt="T-Shirts" />
                <div className="card-body">
                  <h5 className="card-title fw-semibold">T-Shirts & Apparel</h5>
                  <p className="card-text">Premium shirts, hoodies, sweatshirts ready for printing.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm h-100">
                <img src={img2} className="img-fluid" alt="Mugs" />
                <div className="card-body">
                  <h5 className="card-title fw-semibold">Mugs & Drinkware</h5>
                  <p className="card-text">Custom mugs, tumblers, bottles and more.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm h-100">
                <img src={img3} className="img-fluid" alt="Accessories" />
                <div className="card-body">
                  <h5 className="card-title fw-semibold">Accessories</h5>
                  <p className="card-text">Phone cases, bags, stickers, and more merchandise.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">How It Works</h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <span className="display-6 fw-bold">1</span>
                <h5 className="mt-3 fw-semibold">Create Your Designs</h5>
                <p>Upload or create custom artwork for your merchandise.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <span className="display-6 fw-bold">2</span>
                <h5 className="mt-3 fw-semibold">We Print & Fulfill</h5>
                <p>We handle production, packaging, and quality checks.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <span className="display-6 fw-bold">3</span>
                <h5 className="mt-3 fw-semibold">We Ship Worldwide</h5>
                <p>Your customers receive fast & reliable worldwide delivery.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
<section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Why Choose Printify?</h2>
          <div className="row g-4">
            
            <div className="col-md-3">
              <div className="p-4 border rounded shadow-sm h-100">
                <h4 className="fw-bold">Fast Delivery</h4>
                <p className="text-muted">
                  Worldwide fast shipping with trusted fulfillment partners.
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 border rounded shadow-sm h-100">
                <h4 className="fw-bold">High Quality Prints</h4>
                <p className="text-muted">
                  Premium print quality for apparel, accessories, and more.
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 border rounded shadow-sm h-100">
                <h4 className="fw-bold">No Inventory Needed</h4>
                <p className="text-muted">
                  Start your business without storage or upfront costs.
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 border rounded shadow-sm h-100">
                <h4 className="fw-bold">24/7 Support</h4>
                <p className="text-muted">
                  A dedicated team to assist you whenever needed.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===================== PARTNER INTEGRATIONS ===================== */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Partner Integrations</h2>
          <p className="text-muted mb-4">
            Connect Printify with the world’s best eCommerce platforms.
          </p>

          <div className="row justify-content-center g-4">
            <div className="col-md-3">
              <div className="border p-3 shadow-sm rounded">Shopify</div>
            </div>
            <div className="col-md-3">
              <div className="border p-3 shadow-sm rounded">Etsy</div>
            </div>
            <div className="col-md-3">
              <div className="border p-3 shadow-sm rounded">WooCommerce</div>
            </div>
            <div className="col-md-3">
              <div className="border p-3 shadow-sm rounded">Wix</div>
            </div>
            <div className="col-md-3">
              <div className="border p-3 shadow-sm rounded">BigCommerce</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">What Our Customers Say</h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <p className="text-muted">
                  “Amazing quality! I started my online store with Printify and it was incredibly easy.”
                </p>
                <h5 className="fw-bold mt-3">Sarah K.</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <p className="text-muted">
                  “The shipping speed and support team are outstanding. Highly recommended!”
                </p>
                <h5 className="fw-bold mt-3">James R.</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <p className="text-muted">
                  “I love the mockup generator. It makes designing so much fun and simple.”
                </p>
                <h5 className="fw-bold mt-3">Alicia M.</h5>
              </div>
            </div>

          </div>
        </div>
      </section>

      
      {/* ===================== WORLDWIDE SHIPPING MAP ===================== */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-4">We Ship Worldwide</h2>
          <p className="text-muted mb-4">
            Fast and reliable shipping to over 150+ countries.
          </p>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/World_map_-_low_resolution.svg/2000px-World_map_-_low_resolution.svg.png"
            alt="world map"
            className="img-fluid rounded shadow"
          />
        </div>
      </section>

    

     
      {/* ---------------- BIG CTA SECTION ---------------- */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold">Ready to Start Selling?</h2>
          <p className="lead">
            Launch your print-on-demand store today — no inventory needed.
          </p>
          <button className="btn btn-dark btn-lg px-5">
            Get Started
          </button>
        </div>
      </section>

    </div>
    
     
  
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
  
  export default Home;
  