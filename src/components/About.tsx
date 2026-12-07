
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-heading">
          <p className="section-label">01 / ABOUT ME</p>
          <h2>
            Beyond the <span>code.</span>
          </h2>
          <p className="about-subtitle">
            I'm building my future in technology.
          </p>
        </div>

        <div className="about-content">
          <div className="about-story">
            <p>
              I'm <strong>Tresor</strong>, an aspiring Full-Stack Developer
              with a passion for technology, problem-solving and building
              meaningful digital experiences.
            </p>

            <p>
              My journey in technology is driven by curiosity and a desire
              to turn ideas into practical solutions. I hold a Professional
              Diploma in Software Development from OpenLabs Ghana and am
              currently pursuing a two-year Diploma in Information
              Technology at Accra Technical University, with plans to
              further my academic journey through a top-up degree in
              Computer Science.
            </p>

            <p>
              I'm particularly interested in full-stack development,
              where creativity meets engineering — from designing
              intuitive user interfaces to developing reliable
              backend systems.
            </p>

            <p>
              I believe becoming a great software engineer is a
              continuous journey. I'm committed to strengthening my
              technical skills, exploring new technologies and building
              practical applications that solve real-world problems.
            </p>

            <div className="about-quote">
              "Learn continuously. Build intentionally. Improve constantly."
            </div>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <span className="about-icon">🎓</span>
              <h3>Education</h3>
              <p>ATU · Diploma in IT</p>
            </div>

            <div className="about-card">
              <span className="about-icon">⌘</span>
              <h3>Training</h3>
              <p>OpenLabs · Software Development</p>
            </div>

            <div className="about-card">
              <span className="about-icon">⚡</span>
              <h3>Specialisation</h3>
              <p>Full-Stack Development</p>
            </div>

            <div className="about-card">
              <span className="about-icon">🚀</span>
              <h3>Mindset</h3>
              <p>Always learning and building</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
