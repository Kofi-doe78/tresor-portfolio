
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <span className="section-label">GET IN TOUCH</span>

        <h2>Let's Work Together</h2>

        <p className="contact-intro">
          Have a project in mind, an opportunity, or just want to connect?
          I'd be happy to hear from you.
        </p>

        <div className="contact-card">
          <div className="contact-icon">✉</div>

          <h3>Let's start a conversation</h3>

          <p>
            Feel free to reach out through email or explore my work on GitHub.
          </p>

          <a
            href="mailto:agbanutresor@gmail.com"
            className="contact-email"
          >
            agbanutresor@gmail.com
          </a>

          <div className="contact-links">
            <a
              href="mailto:agbanutresor@gmail.com"
              className="contact-button"
            >
              Send Me an Email ↗
            </a>

            <a
              href="https://github.com/Kofi-doe78"
              target="_blank"
              rel="noopener noreferrer"
              className="github-button"
            >
              Visit My GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
