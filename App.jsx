import React, { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="logo">My Website</div>

        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

        <nav className={menuOpen ? "nav active" : "nav"}>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="main">
        <section id="home">
          <h2>Home</h2>
          <p>Welcome to my React website.</p>
        </section>

        <section id="about">
          <h2>About</h2>
          <p>This is the about section.</p>
        </section>

        <section id="services">
          <h2>Services</h2>
          <p>Our services are listed here.</p>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>Contact us anytime.</p>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 My React Website</p>
      </footer>
    </>
  );
}

export default App;