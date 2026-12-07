
import "./Projects.css";

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="section-label">MY WORK</span>
          <h2>Featured Projects</h2>
          <p>
            A selection of projects demonstrating my learning,
            creativity and problem-solving skills.
          </p>
        </div>

        <div className="project-card">
          <div className="project-top">
            <span className="project-number">01</span>
            <span className="project-status">COMPLETED</span>
          </div>

          <div className="project-icon">🏦</div>

          <h3>Banking Management System</h3>

          <p className="project-description">
            A console-based banking application developed in C++.
            It supports account creation, customer login, deposits,
            withdrawals, fund transfers, transaction history and
            administrative account management.
          </p>

          <div className="project-technologies">
            <span>C++</span>
            <span>OOP</span>
            <span>File Handling</span>
            <span>C++17</span>
          </div>

          <a
            href="https://github.com/Kofi-doe78/Banking-System"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            View on GitHub ↗
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;
