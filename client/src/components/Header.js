import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1>SOLACE SUITES</h1>
        <nav>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Make reservation</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
