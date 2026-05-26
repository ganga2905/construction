// Testimonials.jsx

import "./Testimonials.css";
import client1 from '../assets/client1.png'
import client2 from '../assets/client2.png'
import client3 from '../assets/client3.png'

export default function Testimonials() {
  return (
    <section className="testimonial-section">

      {/* GOLD GLOW */}
      <div className="testimonial-glow"></div>

      {/* ========================= */}
      {/* WHY CHOOSE US */}
      {/* ========================= */}

      <div className="choose-us-wrapper">

        {/* LEFT CONTENT */}

        <div className="choose-left">

          <p className="mini-title">
            Why Choose Us
          </p>

          <h1>
            Build On <span>Trust</span>
            <br />
            Driven By <span>Excellence</span>
          </h1>

          <div className="choose-tags">
            <span>✔ Expert Team</span>
            <span>✔ Modern Technology</span>
            <span>✔ Client First Approach</span>
          </div>

        </div>

        {/* RIGHT STATS */}

        <div className="stats-grid">

          <div className="stat-card">
            <h2>15+</h2>
            <h4>Years of Excellence</h4>
            <p>Over landmark projects</p>
          </div>

          <div className="stat-card">
            <h2>250+</h2>
            <h4>Projects Delivered</h4>
            <p>Relentless perfection</p>
          </div>

          <div className="stat-card">
            <h2>100%</h2>
            <h4>Certified Engineers</h4>
            <p>Specialized expertise</p>
          </div>

          <div className="stat-card">
            <h2>98%</h2>
            <h4>On-Time Completion</h4>
            <p>Project discipline</p>
          </div>

          <div className="stat-card">
            <h2>A+</h2>
            <h4>Sustainable Material</h4>
            <p>Finest quality sourced</p>
          </div>

        </div>
      </div>

      {/* LINE */}

      <div className="divider-line"></div>

      {/* ========================= */}
      {/* TESTIMONIAL SECTION */}
      {/* ========================= */}

      <div className="testimonial-header">

        <p className="mini-title">
          Client Feedback
        </p>

        <h1>
          What Our Clients Say
        </h1>

      </div>

      {/* AUTO SLIDER */}

      <div className="testimonial-slider">

        <div className="testimonial-track">

          {/* CARD 1 */}

          <div className="testimonial-card">

            <div className="quote-icon">“</div>

            <p>
              ARKHE transformed our vision into a breathtaking
              reality. Every detail was executed with
              craftsmanship we had never seen before.
            </p>

            <div className="client-info">

              <img src={client1}/>

              <div>
                <h3>Rajesh Sharma</h3>
                <span>Villa Client, Chennai</span>

                <div className="stars">
                  ★★★★★
                </div>
              </div>

            </div>
          </div>

          {/* CARD 2 */}

          <div className="testimonial-card">

            <div className="quote-icon">“</div>

            <p>
              Their luxury construction quality and timely
              execution exceeded every expectation we had.
            </p>

            <div className="client-info">

              <img
                src={client2}
                alt=""
              />

              <div>
                <h3>Arjun Kumar</h3>
                <span>Commercial Client</span>

                <div className="stars">
                  ★★★★★
                </div>
              </div>

            </div>
          </div>

          {/* CARD 3 */}

          <div className="testimonial-card">

            <div className="quote-icon">“</div>

            <p>
              The design innovation and attention to detail
              made our dream villa become a masterpiece.
            </p>

            <div className="client-info">

              <img
                src={client3}
                alt=""
              />

              <div>
                <h3>Priya Nair</h3>
                <span>Interior Client</span>

                <div className="stars">
                  ★★★★★
                </div>
              </div>

            </div>
          </div>

          {/* DUPLICATE FOR SMOOTH LOOP */}

          <div className="testimonial-card">

            <div className="quote-icon">“</div>

            <p>
              ARKHE transformed our vision into a breathtaking
              reality. Every detail was executed beautifully.
            </p>

            <div className="client-info">

              <img
                src={client1}
                alt=""
              />

              <div>
                <h3>Rajesh Sharma</h3>
                <span>Villa Client, Chennai</span>

                <div className="stars">
                  ★★★★★
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}