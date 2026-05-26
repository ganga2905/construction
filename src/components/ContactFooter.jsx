import "./ContactFooter.css";

import { Send } from "lucide-react";
import pic7 from "../assets/pic7.jpeg";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn
} from "react-icons/fa";

export default function ContactFooter() {
  return (
    <section className="contact-footer">

      <div className="contact-card">

        {/* Left Form */}
        <div className="contact-left">

          <p className="contact-subtitle">
            Lets Build Something Extraordinary
          </p>

          <h1>
            Start Your <span>Dream</span> Project Today
          </h1>

          <form className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Email ID"
            />

            <input
              type="text"
              placeholder="Mobile Number"
            />

            <select>
              <option>Type of Project</option>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Interior Design</option>
            </select>

            <textarea
              rows="5"
              placeholder="Type Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>
        </div>

        {/* Right Image */}

        <div className="contact-right">
               <img src={pic7} alt="pic7" />
        </div>

      </div>

      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-grid">

          <div>
            <h2>
              ARK<span>HE</span>
            </h2>

            <p>
              Building extraordinary spaces since 2008.
              Where vision meets craft and dreams
              become landmarks.
            </p>

            <div className="social-icons">
               <FaFacebookF size={18} />
              <FaInstagram size={18} />
            <FaLinkedinIn size={18} />
            </div>
          </div>

          <div>
            <h3>Company</h3>

            <ul>
              <li>About Us</li>
              <li>Our Team</li>
              <li>Careers</li>
              <li>Sustainability</li>
            </ul>
          </div>

          <div>
            <h3>Services</h3>

            <ul>
              <li>Residential</li>
              <li>Commercial</li>
              <li>Interior Design</li>
              <li>Smart Homes</li>
            </ul>
          </div>

          <div>
            <h3>Newsletter</h3>

            <p>
              Subscribe for architecture insights
              and project updates.
            </p>

            <div className="newsletter">
              <input
                type="email"
                placeholder="Your Email"
              />

              <button>
                <Send size={16} />
              </button>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 ARKHE Construction & Architecture.
          </p>

          <div>
            Privacy Policy • Terms • Sitemap
          </div>
        </div>

      </footer>

    </section>
  );
}