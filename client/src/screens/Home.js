import React from 'react';
import './Home.css';
import WelcomeSection from '../components/WelcomeSection';
import ContactSection from '../components/ContactSection';


function Home() {
  return (
    <div className="Home">
      <main>
        <WelcomeSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default Home;
