
// Home.jsx

import "./Home.css";
import pic1 from "../assets/pic1.jpeg";

import {
  ArrowRight,
  Menu,
  X
} from "lucide-react";

import { useState } from "react";

export default function Home() {

  // MOBILE MENU STATE
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="hero">

      {/* NAVBAR */}

      <nav className="navbar">

        {/* LOGO */}

        <div className="logo">
          ARK<span>HE</span>
        </div>

        {/* DESKTOP NAV */}

        <ul className="nav-links">

          <li>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() =>
                document
                  .getElementById("about")
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
              }
            >
              About
            </button>
          </li>

          <li>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() =>
                document
                  .getElementById("services")
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
              }
            >
              Services
            </button>
          </li>

          <li>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
              }
            >
              Projects
            </button>
          </li>
                    
          <li>
            <button
              type="button"
              className="nav-link-btn"
            >
              Portfolio
            </button>
          </li>

          <li>
            <button
              type="button"
              className="nav-link-btn"
            >
              Insights
            </button>
          </li>

        </ul>

        {/* NAV BUTTON */}

        <button className="nav-btn">
          Get Consultation
        </button>

        {/* HAMBURGER */}

        <div
          className="menu-icon"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          {
            menuOpen
              ? <X size={30} />
              : <Menu size={30} />
          }
        </div>

      </nav>

      {/* MOBILE MENU */}

      <div
        className={
          menuOpen
            ? "mobile-menu active"
            : "mobile-menu"
        }
      >

        <button
          onClick={() => {
            document
              .getElementById("about")
              ?.scrollIntoView({
                behavior: "smooth",
              });

            setMenuOpen(false);
          }}
        >
          About
        </button>

        <button
          onClick={() => {
            document
              .getElementById("services")
              ?.scrollIntoView({
                behavior: "smooth",
              });

            setMenuOpen(false);
          }}
        >
          Services
        </button>

        <button
          onClick={() => {
            document
              .getElementById("projects")
              ?.scrollIntoView({
                behavior: "smooth",
              });

            setMenuOpen(false);
          }}
        >
          Projects
        </button>

        <button>Portfolio</button>

        <button>Insights</button>

      </div>

      {/* HERO CONTENT */}

      <div className="hero-container">

        {/* LEFT */}

        <div className="hero-left">

          <p className="sub-title">
            EST. 2008 • PREMIUM CONSTRUCTION
          </p>

          <h1>
            Building Future
            <br />
            Landmarks
          </h1>

          <p className="description">
            We design, engineer, and construct
            exceptional spaces that stand as
            testaments to innovation,
            craftsmanship, and timeless elegance.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              Get Free Consultation
            </button>

            <button className="secondary-btn">
              View Projects
              <ArrowRight size={18} />
            </button>

          </div>

          {/* STATS */}

          <div className="stats-box">

            <div>
              <h2>15+</h2>
              <p>Years Experience</p>
            </div>

            <div>
              <h2>250+</h2>
              <p>Projects Delivered</p>
            </div>

            <div>
              <h2>500+</h2>
              <p>Happy Clients</p>
            </div>

            <div>
              <h2>12</h2>
              <p>Ongoing Projects</p>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}

        <div className="hero-right">

          <img
            src={pic1}
            alt="pic1"
          />

        </div>

      </div>

      {/* BOTTOM STRIP */}

      <div className="bottom-strip">

        <span>● Luxury Villas</span>
        <span>● Commercial Projects</span>
        <span>● Interior Construction</span>
        <span>● Smart Homes</span>
        <span>● Renovation</span>

      </div>

    </section>
  );
}