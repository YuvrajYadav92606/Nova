import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">CURATED FOR THE MODERN YOU</p>

          <h1>
            Find things
            <br />
            <em>worth having.</em>
          </h1>

          <p className="hero-description">
            Discover thoughtfully selected products across fashion, technology,
            lifestyle and more.
          </p>

          <div className="hero-actions">
            <Link to="/shop" className="primary-button">
              Explore collection
              <span>↗</span>
            </Link>

            <span className="hero-note">New arrivals every week</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-circle"></div>

          <div className="art-card">
            <span className="art-number">01</span>
            <span className="art-label">
              NEW
              <br />
              SEASON
            </span>
          </div>

          <div className="art-decoration">+</div>
        </div>
      </section>

      <section className="feature-strip">
        <div className="feature-item">
          <span className="feature-number">01</span>
          <div>
            <h3>Curated selection</h3>
            <p>Products chosen with intention.</p>
          </div>
        </div>

        <div className="feature-item">
          <span className="feature-number">02</span>
          <div>
            <h3>Fast delivery</h3>
            <p>Simple, reliable shipping.</p>
          </div>
        </div>

        <div className="feature-item">
          <span className="feature-number">03</span>
          <div>
            <h3>Secure checkout</h3>
            <p>Your experience comes first.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
