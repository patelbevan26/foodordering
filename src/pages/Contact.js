import react from "react";
import "./contact.css";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    e.target.reset();
  };

  return (
    <div className="contact-page">

      {/* Contact Banner */}

      <section className="contact-banner">
        <h1>Contact Us</h1>
        <p>Home / Contact</p>
      </section>

      {/* Contact Section */}

      <section className="container contact-section">

        <div className="section-title">
          <span>Get In Touch</span>
          <h2>Contact With Us</h2>
          <p>
            Have any questions? Feel free to contact us.
            We are always ready to help you.
          </p>
        </div>

        <div className="contact-wrapper">

          {/* Contact Information */}

          <div className="contact-info">

            <h2>Let's Talk</h2>

            <p>
              We would love to hear from you.
              Contact us for any questions or food orders.
            </p>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Our Address</h3>
                <p>Ahmedabad, Gujarat, India</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Phone Number</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div>
                <h3>Email Address</h3>
                <p>foodies@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">🕒</div>
              <div>
                <h3>Opening Hours</h3>
                <p>Monday - Sunday: 9 AM - 10 PM</p>
              </div>
            </div>

          </div>

          {/* Contact Form */}

          <div className="contact-form-box">

            <h2>Send Us A Message</h2>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                required
              />

              <input
                type="tel"
                placeholder="Your Phone Number"
              />

              <input
                type="text"
                placeholder="Subject"
                required
              />

              <textarea
                rows="5"
                placeholder="Write Your Message..."
                required
              ></textarea>

              <button type="submit" className="contact-submit">
                Send Message
              </button>

            </form>

          </div>

        </div>

      </section>

      {/* Contact CTA */}

      <section className="contact-cta">
        <h2>Enjoy Delicious Food With Foodies!</h2>
        <p>Fresh food, amazing taste and excellent service.</p>
      </section>

    </div>
  );
}

export default Contact;