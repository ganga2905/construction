// ProjectsShowcase.jsx

import "./ProjectsShowcase.css";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import pic1 from "../assets/pic1.jpeg";
import pic4 from "../assets/pic2.jpeg";
import pic5 from "../assets/pic5.jpeg";
import pic6 from "../assets/pic6.jpeg";
import pic7 from "../assets/pic7.jpeg";

export default function ProjectsShowcase() {
  return (
    <section className="projects-showcase">

      {/* GOLD GLOW */}
      <div className="project-bg-glow"></div>

      {/* ===================== */}
      {/* UPCOMING PROJECTS */}
      {/* ===================== */}

      <div className="section-header">

        <div>
          <p className="mini-title">
            WHAT WE BUILD
          </p>

          <h1>
            Iconic Upcoming Projects
          </h1>
        </div>

        <button className="view-btn">
          View All Projects
          <ArrowRight size={18} />
        </button>
      </div>

      {/* FILTER */}

      <div className="filter-tabs">

        <button className="active-filter">
          All Projects
        </button>

        <button>Residential</button>

        <button>Commercial</button>

      </div>

      {/* PROJECT SLIDER */}

      <div className="slider-wrapper">

        <button className="nav-arrow left">
          <ChevronLeft />
        </button>

        <div className="project-slider">

          {/* CARD 1 */}

          <div className="upcoming-card">
                <img src={pic4} alt="pic2" />

            <div className="card-overlay">

              <div>
                <span className="status green">
                  ● UNDER CONSTRUCTION
                </span>

                <p>Commercial Building</p>

                <h2>The Meridian Tower</h2>

                <small>
                  Dubai, UAE • Q3 2026 • 480,000 sq.ft
                </small>
              </div>

              <button className="circle-btn">
                <ArrowRight />
              </button>

            </div>
          </div>

          {/* CARD 2 */}

          <div className="upcoming-card active-card">
             <img src={pic5} alt="pic2" />

            <div className="card-overlay">

              <div>
                <span className="status yellow">
                  ● PLANNING PHASE
                </span>

                <p>Commercial Building</p>

                <h2>Villa Serenita</h2>

                <small>
                  Chennai, India • Q1 2027 • 12,500 sq.ft
                </small>
              </div>

              <button className="circle-btn">
                <ArrowRight />
              </button>

            </div>
          </div>

          {/* CARD 3 */}

          <div className="upcoming-card">
             <img src={pic5} alt="pic2" />

            <div className="card-overlay">

              <div>
                <span className="status green">
                  ● STRUCTURAL PHASE
                </span>

                <p>Commercial Building</p>

                <h2>Crescent Business Hub</h2>

                <small>
                  Mumbai, India • Q4 2026 • 200,000 sq.ft
                </small>
              </div>

              <button className="circle-btn">
                <ArrowRight />
              </button>

            </div>
          </div>

        </div>

        <button className="nav-arrow right">
          <ChevronRight />
        </button>

      </div>

      {/* ===================== */}
      {/* COMPLETED PROJECTS */}
      {/* ===================== */}

      <div className="completed-section">

        <div className="section-header">

          <div>
            <p className="mini-title">
              OUR WORKS
            </p>

            <h1>
              Completed Projects
            </h1>
          </div>

          <button className="view-btn">
            Explore All Projects
            <ArrowRight size={18} />
          </button>
        </div>

        {/* FILTER */}

        <div className="filter-tabs">

          <button className="active-filter">
            All Projects
          </button>

          <button>Residential</button>

          <button>Commercial</button>

          <button>Interior</button>

          <button>Villas</button>

        </div>

        {/* GRID */}

        <div className="completed-grid">

          {/* LEFT BIG IMAGE */}

          <div className="big-project-card">
             <img src={pic1} alt="pic2" />

            <div className="completed-overlay">
              <span>VILLA</span>

              <h2>Azure Palm Villa</h2>

              <p>2024 • 14,500 sq.ft</p>
            </div>

          </div>

          {/* RIGHT SMALL GRID */}

          <div className="small-grid">

            <div className="small-card">
                <img src={pic4} alt="pic2" />

              <div className="small-overlay">
                <span>VILLA</span>
                <h3>Azure Palm Villa</h3>
                <p>2024 • 14,500 sq.ft</p>
              </div>
            </div>

            <div className="small-card">
                <img src={pic7} alt="pic2" />

              <div className="small-overlay">
                <span>VILLA</span>
                <h3>Azure Palm Villa</h3>
                <p>2024 • 14,500 sq.ft</p>
              </div>
            </div>

            <div className="small-card">
               <img src={pic7} alt="pic2" />
            

              <div className="small-overlay">
                <span>VILLA</span>
                <h3>Azure Palm Villa</h3>
                <p>2024 • 14,500 sq.ft</p>
              </div>
            </div>

            <div className="small-card">
              <img src={pic6} alt="pic2" />

              <div className="small-overlay">
                <span>VILLA</span>
                <h3>Azure Palm Villa</h3>
                <p>2024 • 14,500 sq.ft</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}