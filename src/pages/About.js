import { Link } from "react-router-dom";
import "./about.css";
function About() {
  return (
    <div className="about-page">

      {/* About Banner */}

      <section className="about-banner">
        <h1>About Us</h1>
        <p>Home / About Us</p>
      </section>

      {/* About Section */}

      <section className="container about-section">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900"
            alt="Delicious restaurant food"
          />
        </div>

        <div className="about-content">

          <span className="about-tag">Welcome To Foodies</span>

          <h2>We Serve Delicious Food With Love</h2>

          <p>
            Welcome to Foodies! We believe that great food
            brings people together. Our mission is to provide
            delicious, fresh and healthy food to our customers.
          </p>

          <p>
            Our professional chefs prepare every meal with
            passion and care. We always focus on food quality,
            customer satisfaction and amazing taste.
          </p>

          <div className="about-stats">

            <div className="stat-box">
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>

            <div className="stat-box">
              <h3>500+</h3>
              <p>Happy Customers</p>
            </div>

            <div className="stat-box">
              <h3>50+</h3>
              <p>Food Items</p>
            </div>

          </div>

          <Link to="/menu" className="about-btn">
            Explore Menu
          </Link>

        </div>

      </section>

      {/* Our Mission */}

      <section className="mission-section">

        <div className="section-title">
          <span>Our Mission</span>
          <h2>Why Choose Foodies?</h2>
          <p>We make every meal special for our customers.</p>
        </div>

        <div className="container mission-grid">

          <div className="mission-card">
            <div className="mission-icon">🍔</div>
            <h3>Quality Food</h3>
            <p>
              We use fresh and high-quality ingredients
              to prepare delicious meals.
            </p>
          </div>

          <div className="mission-card">
            <div className="mission-icon">👨‍🍳</div>
            <h3>Expert Chefs</h3>
            <p>
              Our professional chefs prepare every dish
              with love and passion.
            </p>
          </div>

          <div className="mission-card">
            <div className="mission-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>
              We provide quick and reliable food delivery
              to your doorstep.
            </p>
          </div>

        </div>

      </section>

      {/* About CTA */}

      <section className="about-cta">

        <h2>Enjoy Delicious Food With Us!</h2>

        <p>
          Visit our menu and discover your favourite dishes.
        </p>

        <Link to="/menu" className="about-btn">
          View Our Menu
        </Link>

      </section>

    </div>
  );
}

export default About;