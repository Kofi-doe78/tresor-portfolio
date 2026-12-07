
import "./Education.css";

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">
        <div className="education-heading">
          <span className="section-label">MY BACKGROUND</span>
          <h2>Education & Experience</h2>
          <p>
            My academic journey and professional training in
            information technology and software development.
          </p>
        </div>

        <div className="education-timeline">
          <div className="education-card">
            <span className="education-date">APRIL 2025</span>
            <h3>Professional Diploma in Software Development</h3>
            <h4>OpenLabs Ghana</h4>
            <p>
              Completed professional training in software development,
              building a foundation in programming and modern software
              development concepts.
            </p>
            <span className="education-type">PROFESSIONAL TRAINING</span>
          </div>

          <div className="education-card">
            <span className="education-date">CURRENT</span>
            <h3>Diploma in Information Technology</h3>
            <h4>Accra Technical University (ATU)</h4>
            <p>
              Studying Information Technology, developing knowledge
              in programming, computer systems, networking and
              software development.
            </p>
            <span className="education-type">ACADEMIC EDUCATION</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
