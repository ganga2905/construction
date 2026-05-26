// Services.jsx

import "./Services.css";
import {
  Building2,
  Home,
  Paintbrush,
  Hammer,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  return (
    <section className="services-section">

      {/* BACKGROUND GLOW */}
      <div className="bg-circle"></div>

      <div className="services-top">

        {/* LEFT CONTENT */}
        <div className="services-heading">
          <p>WHAT WE BUILD</p>

          <h1>
            Our <span>Services</span>
          </h1>

          <h3>
            End to End Construction Solution
          </h3>
        </div>

        {/* BUTTON */}
        <button className="service-btn">
          View All Services
          <ArrowRight size={18} />
        </button>
      </div>

      {/* MAIN CONTENT */}

      <div className="services-container">

        {/* LEFT SIDE DESIGN */}
        <div className="services-left">

          <div className="rotating-ring"></div>

          <div className="glass-circle"></div>

        </div>

        {/* RIGHT SIDE CARDS */}

        <div className="services-grid">

          {/* CARD 1 */}
          <div className="service-card">
            <div className="service-icon">
              <Home size={26} />
            </div>

            <div>
              <h2>Residential</h2>

              <p>
                Custom homes built with precision
                and modern luxury design.
              </p>

              <span>
                Learn More <ArrowRight size={14} />
              </span>
            </div>
          </div>

          {/* CARD 2 */}

          <div className="service-card">
            <div className="service-icon">
              <Building2 size={26} />
            </div>

            <div>
              <h2>Commercial Buildings</h2>

              <p>
                Premium business spaces designed
                for innovation and identity.
              </p>

              <span>
                Learn More <ArrowRight size={14} />
              </span>
            </div>
          </div>

          {/* CARD 3 */}

          <div className="service-card">
            <div className="service-icon">
              <Paintbrush size={26} />
            </div>

            <div>
              <h2>Interior Design</h2>

              <p>
                Elegant interiors crafted for
                comfort and timeless style.
              </p>

              <span>
                Learn More <ArrowRight size={14} />
              </span>
            </div>
          </div>

          {/* CARD 4 */}

          <div className="service-card">
            <div className="service-icon">
              <Hammer size={26} />
            </div>

            <div>
              <h2>Renovation</h2>

              <p>
                Transforming spaces with modern
                upgrades and premium finishes.
              </p>

              <span>
                Learn More <ArrowRight size={14} />
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}