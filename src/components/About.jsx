// About.jsx

import "./About.css";
import {
  ShieldCheck,
  Leaf,
  TimerReset,
  Compass,
} from "lucide-react";
import pic2 from "../assets/pic2.jpeg";

export default function About() {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT CONTENT */}
        <div className="about-left">

          <p className="about-subtitle">
            OUR STORY & VISION
          </p>

          <h1>
            Where Vision Meets Craft
          </h1>

          <p className="about-description">
            Since 2008, ARKHE has been at the forefront of premium
            construction and architectural design. We merge
            traditional craftsmanship with cutting-edge technology,
            creating structures that are not just buildings —
            but living legacies.
          </p>

          {/* FEATURE BOXES */}

          <div className="feature-grid">

            <div className="feature-card">
              <div className="icon-box">
                <Compass size={28} />
              </div>

              <div>
                <h3>Premium Materials</h3>
                <p>Finest sourced globally</p>
              </div>
            </div>

            <div className="feature-card">
              <div className="icon-box">
                <ShieldCheck size={28} />
              </div>

              <div>
                <h3>Expert Engineers</h3>
                <p>Certified & experienced</p>
              </div>
            </div>

            <div className="feature-card">
              <div className="icon-box">
                <Leaf size={28} />
              </div>

              <div>
                <h3>Sustainable Build</h3>
                <p>Eco-conscious methods</p>
              </div>
            </div>

            <div className="feature-card">
              <div className="icon-box">
                <TimerReset size={28} />
              </div>

              <div>
                <h3>Timely Delivery</h3>
                <p>On-schedule always</p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}

        <div className="about-right">

          {/* <img
            src="/images/about-building.jpg"
            alt="Luxury Villa"
          /> */}
            <img src={pic2} alt="pic2" />

          {/* FLOATING EXPERIENCE CARD */}

          <div className="experience-card">
            <h2>15+</h2>
            <p>YEARS OF</p>
            <span>EXCELLENCE</span>
          </div>

        </div>
      </div>
    </section>
  );
}