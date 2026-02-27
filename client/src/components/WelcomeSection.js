import React from "react";
import "./WelcomeSection.css";

const WelcomeSection = () => {
  return (
    <section className="welcome-section">
      <div className="container">
        <div className="welcome-container">
          <div className="welcome-image">
            <img src="pool.webp" alt="Hotel view" />
          </div>
          <div className="welcome-text">
            <h2>Welcome to Solace Suites</h2>
            <p>
              Welcome to our elegant hotel, where luxury and hospitality unite
              to offer an unforgettable experience. With stunning views and
              modern amenities, our rooms provide a tranquil retreat. Unwind at
              our spa or poolside, and our dedicated team is committed to
              exceeding your expectations, ensuring every moment is memorable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
