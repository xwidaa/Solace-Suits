import React from "react";
import "./ContactSection.css";

const ContactSection = () => {
  return (
    <section className="contact-section">
      <div className="container">
        <div className="row">
          <div className="col-md-4 info">
            <h3>Contact Information</h3>
            <p>
              <img src="email.png" />
              <a href="mailto:solace_suites@gmail.com">
                : solace_suites@gmail.com
              </a>
            </p>
            <p>
              <img src="phone.png" />
              <a href="tel:0767530034">: 0767530034</a>
            </p>
          </div>
          <div className="col-md-6">
            <p className="wr">
              Join our community on social media to stay updated with our latest
              news, offers, and content. We appreciate your support and look
              forward to connecting with you.
            </p>
          </div>
          <div className="col-md-2">
            <div className="social-icons">
              <a href="#">
                <img src="facebook.png" alt="Facebook" />
              </a>
              <a href="#">
                <img src="insta.png" alt="Instagram" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
