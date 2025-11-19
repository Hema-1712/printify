import React, { useEffect, useState } from "react";
import "../assets/style/style.css";
import icon from "../assets/images/logo.png";
import { Link } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import img1 from "../assets/images/p1.webp";
import img2 from "../assets/images/p2.webp";
import img3 from "../assets/images/p3.webp";
import img4 from "../assets/images/p4.webp";
import img5 from "../assets/images/p5.webp";
import img6 from "../assets/images/p6.webp";
import img7 from "../assets/images/p7.webp";
import img8 from "../assets/images/p8.webp";
import img9 from "../assets/images/p9.webp";
import img10 from "../assets/images/p10.webp";
import img11 from "../assets/images/p11.webp";
import img12 from "../assets/images/p12.webp";

function Shop() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const products = [
    { id: 1, name: "Sketchnbook", price: 230, img: img1 },
    { id: 2, name: "MDF Wooden Puzzles", price: 240, img: img2 },
    { id: 3, name: "Ornament​s", price: 110, img: img3 },
    { id: 4, name: "Acrylic Coasters", price: 109, img: img4 },
    { id: 5, name: "Luggage Tags", price: 119, img: img5 },
    { id: 6, name: "Daily Planner", price: 129, img: img6 },
    { id: 7, name: "Steel Water Bottle", price: 219, img: img7 },
    { id: 8, name: "Tote Bags", price: 99, img: img8 },
    { id: 9, name: "Posters", price: 139, img: img9 },
    { id: 10, name: "Poster Frames", price: 159, img: img10 },
    { id: 11, name: "Black Coffee Mug", price: 219, img: img11 },
    { id: 12, name: "White Coffee Mugs", price: 179, img: img12 },
  ];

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

              <li className="nav-item mx-2">
                <form className="d-flex">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                  />
                </form>
              </li>

              <li className="nav-item mx-2 py-2">
                <a href="tel:+919442482810" className="btn btn-success">
                  📞 Call Us: +91 9442482810
                </a>
              </li>

              <li className="nav-item mx-2">
                <Link to="/login" className="btn btn-primary fw-bold px-3 py-1">
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HEADER BANNER */}
      <section className="py-5 bg-warning text-white text-center">
        <div className="container">
          <h1 className="fw-bold">Our Services</h1>
          <p>Everything you need to launch & scale your print-on-demand business.</p>
        </div>
      </section>
<section className="py-5 bg-light"> <div className="container text-center"> <h2 className="fw-bold mb-4">What We Offer</h2> <div className="row g-4"> {/* 1 — Print On Demand */} <div className="col-md-4"> <div className="p-4 rounded border shadow-sm h-100 bg-white"> <h4 className="fw-bold">Print-On-Demand</h4> <p className="text-muted"> Sell custom merchandise without holding any inventory. We handle printing and shipping. </p> </div> </div> {/* 2 — Custom Product Design */} <div className="col-md-4"> <div className="p-4 rounded border shadow-sm h-100 bg-white"> <h4 className="fw-bold">Custom Product Design</h4> <p className="text-muted"> Upload your artwork or create new designs using our easy-to-use editor. </p> </div> </div> {/* 3 — eCommerce Integration */} <div className="col-md-4"> <div className="p-4 rounded border shadow-sm h-100 bg-white"> <h4 className="fw-bold">Store Integrations</h4> <p className="text-muted"> Connect with Shopify, Etsy, WooCommerce, Wix, and more in one click. </p> </div> </div> </div> </div> </section>
      {/* PRODUCTS GRID */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold mb-4 text-center">Products</h2>

          <div className="row g-4">
            {products.map((item) => (
              <div className="col-md-4" key={item.id}>
                <div className="card h-100 shadow-sm">
                  <img src={item.img} className="img-fluid" alt="product" />

                  <div className="card-body text-center">
                    <h5 className="fw-bold">{item.name}</h5>
                    <p className="text-muted">${item.price}</p>
                    <button className="btn btn-primary w-100">
                      Customize Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
<section className="py-5"> <div className="container text-center"> <h2 className="fw-bold mb-4">Powerful Tools for Your Business</h2> <div className="row g-4"> {/* Mockup Generator */} <div className="col-md-3"> <div className="p-4 border rounded shadow-sm h-100"> <h5 className="fw-bold">Mockup Generator</h5> <p className="text-muted"> Create beautiful product images instantly. </p> </div> </div> {/* Bulk Ordering */} <div className="col-md-3"> <div className="p-4 border rounded shadow-sm h-100"> <h5 className="fw-bold">Bulk Order Support</h5> <p className="text-muted"> Discounts and premium support for large orders. </p> </div> </div> {/* Branding */} <div className="col-md-3"> <div className="p-4 border rounded shadow-sm h-100"> <h5 className="fw-bold">Brand Customization</h5> <p className="text-muted"> Custom labels, packaging, and branding solutions. </p> </div> </div> {/* Global Shipping */} <div className="col-md-3"> <div className="p-4 border rounded shadow-sm h-100"> <h5 className="fw-bold">Worldwide Shipping</h5> <p className="text-muted"> Reliable shipping to over 150+ countries. </p> </div> </div> </div> </div> </section> <section className="py-5"> <div className="container text-center"> <h2 className="fw-bold mb-4">Pricing Plans</h2> <div className="row g-4"> <div className="col-md-4"> <div className="p-4 border rounded shadow-sm h-100"> <h4 className="fw-bold">Free Plan</h4> <p className="text-muted">Perfect for beginners</p> <h2 className="fw-bold">$0</h2> <ul className="list-unstyled mt-3 text-muted"> <li>Unlimited Products</li> <li>Free Mockup Generator</li> <li>Email Support</li> </ul> <button className="btn btn-primary w-100 mt-3"> Get Started </button> </div> </div> <div className="col-md-4"> <div className="p-4 border rounded shadow-sm h-100 bg-light"> <h4 className="fw-bold">Premium</h4> <p className="text-muted">Best for scaling stores</p> <h2 className="fw-bold">$24.99/mo</h2> <ul className="list-unstyled mt-3 text-muted"> <li>All Free Features</li> <li>Up to 20% Product Discount</li> <li>Priority Support</li> </ul> <button className="btn btn-primary w-100 mt-3"> Choose Plan </button> </div> </div> <div className="col-md-4"> <div className="p-4 border rounded shadow-sm h-100"> <h4 className="fw-bold">Enterprise</h4> <p className="text-muted">For large brands</p> <h2 className="fw-bold">Custom</h2> <ul className="list-unstyled mt-3 text-muted"> <li>Personal Account Manager</li> <li>Custom Integrations</li> <li>Bulk Order Discounts</li> </ul> <button className="btn btn-primary w-100 mt-3"> Contact Sales </button> </div> </div> </div> </div> </section> {/* ===================== START DESIGNING TOOLS ===================== */} <section className="py-5"> <div className="container text-center"> <h2 className="fw-bold mb-4">Design Tools</h2> <div className="row g-4"> <div className="col-md-4"> <div className="p-4 border rounded shadow-sm h-100"> <h4 className="fw-bold">Mockup Generator</h4> <p className="text-muted"> Create product previews with ease. </p> </div> </div> <div className="col-md-4"> <div className="p-4 border rounded shadow-sm h-100"> <h4 className="fw-bold">Logo Maker</h4> <p className="text-muted"> Build a professional brand identity. </p> </div> </div> <div className="col-md-4"> <div className="p-4 border rounded shadow-sm h-100"> <h4 className="fw-bold">Design Templates</h4> <p className="text-muted"> Explore thousands of ready-made designs. </p> </div> </div> </div> </div> </section> <section className="py-5 bg-warning text-white text-center"> <div className="container"> <h2 className="fw-bold mb-3">Stay Updated</h2> <p className="mb-4"> Subscribe to receive updates, new tools, and special offers. </p> <div className="row justify-content-center"> <div className="col-md-6"> <input type="email" className="form-control mb-3" placeholder="Enter your email" /> <button className="btn btn-danger w-100">Subscribe</button> </div> </div> </div> </section>
      {/* FOOTER */}
      <footer>
        <div className="footer-content p-4 d-flex justify-content-around flex-wrap">
          <div className="footer-links">
            <h4>PRINTIFY</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>SHOP</h3>
            <ul>
              <li><a href="#">All Products</a></li>
              <li><a href="#">Categories</a></li>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Quality Check</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>SUPPORT</h3>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Stay Updated</h4>
            <form className="d-flex gap-2">
              <input type="email" className="form-control" placeholder="Email" />
              <button className="btn btn-danger">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom text-center p-3">
          <p>PRINTIFY © 2025 All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Shop;
