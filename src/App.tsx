
import "./App.css";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

function App() {
  return (
    <main className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">
          TRESOR<span>.DEV</span>
        </a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <span>↗</span>
        </a>
      </nav>

      {/* Hero section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            BUILDING MY NEXT CHAPTER
          </div>

          <p className="intro">&gt; hello_world();</p>

          <h1>
            Hi, I'm <span>Tresor.</span>
          </h1>

          <h2>
            Full-Stack
            <br />
            <span>Developer</span>
          </h2>

          <p className="hero-description">
            I build modern digital experiences through clean code,
            thoughtful design and creative problem-solving.
            Turning ideas into practical solutions, one line at a time.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <span>→</span>
            </a>

            <a href="#about" className="secondary-button">
              More About Me <span>↗</span>
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/Kofi-doe78" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="#contact">Contact ↗</a>
          </div>
        </div>

        {/* Developer code panel */}
        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="code-window">
            <div className="window-header">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <p>developer.ts</p>
              <span className="window-menu">•••</span>
            </div>

            <div className="code-content">
              <p><span className="code-purple">const</span> developer = {"{"}</p>
              <p className="indent">
                name: <span className="code-green">"Tresor"</span>,
              </p>
              <p className="indent">
                role: <span className="code-green">"Full-Stack Developer"</span>,
              </p>
              <p className="indent">
                location: <span className="code-green">"Ghana 🇬🇭"</span>,
              </p>
              <p className="indent">
                passion: <span className="code-green">"Building solutions"</span>,
              </p>
              <p className="indent">
                learning: [
              </p>
              <p className="indent double-indent">
                <span className="code-orange">"React"</span>,
              </p>
              <p className="indent double-indent">
                <span className="code-orange">"TypeScript"</span>,
              </p>
              <p className="indent double-indent">
                <span className="code-orange">"Node.js"</span>
              </p>
              <p className="indent">]</p>
              <p>{"};"}</p>
              <br />
              <p>
                <span className="code-purple">console</span>.log(
              </p>
              <p className="indent">
                <span className="code-green">"Let's build something great!"</span>
              </p>
              <p>);</p>
              <span className="cursor"></span>
            </div>

            <div className="code-footer">
              <span>● SYSTEM ONLINE</span>
              <span>UTF-8</span>
            </div>
          </div>

          <div className="floating-card">
            <span className="floating-icon">&lt;/&gt;</span>
            <div>
              <strong>CREATIVE MINDSET</strong>
              <p>Always learning. Always building.</p>
            </div>
          </div>
        </div>
      </section>

      <Navbar />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />

      {/* Bottom information strip */}
      <section className="tech-strip">
        <span>DESIGNING</span>
        <span className="strip-symbol">✳</span>
        <span>DEVELOPING</span>
        <span className="strip-symbol">✳</span>
        <span>LEARNING</span>
        <span className="strip-symbol">✳</span>
        <span>INNOVATING</span>
      </section>
    </main>
  );
}

export default App;
