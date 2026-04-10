import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div className="page">
      <Navbar />

      <main className="about-container">
        <h1>🌍 About Country Explorer</h1>

        <p className="about-intro">
          Country Explorer is an interactive web application designed to help
          users discover detailed information about countries around the world
          in a fast and visually engaging way.
        </p>

        {/* FEATURES */}
        <section className="about-section">
          <h2>✨ Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              🔍 Search any country instantly
            </div>
            <div className="feature-card">
              📊 View detailed country information
            </div>
            <div className="feature-card">
              🌍 Explore maps and geography
            </div>
            <div className="feature-card">
              ⚡ Fast and responsive design
            </div>
          </div>
        </section>

        {/* TECH */}
        <section className="about-section">
          <h2>🛠️ Technologies Used</h2>
          <ul>
            <li>React & Next.js</li>
            <li>TypeScript</li>
            <li>REST Countries API</li>
            <li>CSS (custom styling)</li>
          </ul>
        </section>

        {/* TEAM */}
        <section className="about-section">
          <h2>👩‍💻 Our Team</h2>
          <p>
            This project was developed collaboratively by:
          </p>
          <ul>
            <li>Hazal Ozturk</li>
            <li>Syeda Nowal Shah</li>
            <li>Oumaima Deri</li>
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}