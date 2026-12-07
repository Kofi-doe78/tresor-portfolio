
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="footer-logo">
          Tresor<span>.dev</span>
        </a>

        <p className="footer-tagline">
          Building, learning and creating one project at a time.
        </p>

        <div className="footer-socials">
          <a
            href="https://github.com/Kofi-doe78"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a href="mailto:agbanutresor@gmail.com">
            Email ↗
          </a>
        </div>

        <div className="footer-divider"></div>

        <p className="footer-copyright">
          © {new Date().getFullYear()} Tresor.dev. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
