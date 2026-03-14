import React from "react";
import { FaGithub, FaFacebook, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">

          {/* About */}
          <div className="col-md-3 mb-4">
            <h5 className="text-warning">MyWebsite</h5>
            <p>
              We provide the best services and products for our customers.
              Quality and trust are our priorities.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h5 className="text-warning">Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-light text-decoration-none">About</a></li>
              <li><a href="/menu" className="text-light text-decoration-none">Menu</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-md-3 mb-4">
            <h5 className="text-warning">Services</h5>
            <ul className="list-unstyled">
              <li>Web Design</li>
              <li>React Development</li>
              <li>UI/UX Design</li>
              <li>SEO</li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-2 mb-4">
            <h5 className="text-warning">Follow Us</h5>

            <div className="d-flex flex-column gap-2">

              <a
                href="https://github.com/GundaniyaHarmit"
                target="_blank"
                rel="noreferrer"
                className="text-light text-decoration-none"
              >
                <FaGithub className="me-2" /> GitHub
              </a>

              <a
                href="https://www.facebook.com/harmit.gundaniya.90"
                target="_blank"
                rel="noreferrer"
                className="text-light text-decoration-none"
              >
                <FaFacebook className="me-2" /> Facebook
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-light text-decoration-none"
              >
                <FaInstagram className="me-2" /> Instagram
              </a>

            </div>
          </div>

          {/* Contact */}
          <div className="col-md-2 mb-4">
            <h5 className="text-warning">Contact</h5>
            <p>Email: harmitgundaniya7@gmail.com</p>
            <p>Phone: +91 1122334455</p>
            <p>Gujarat, India</p>
          </div>

        </div>

        <hr />

        <div className="text-center">
          <p className="mb-0">© 2026 MyWebsite | All Rights Reserved</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;