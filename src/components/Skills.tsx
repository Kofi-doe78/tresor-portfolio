
import { useState } from "react";
import "./Skills.css";

const skillCategories = ["All", "Frontend", "Backend", "Database", "Tools"];

const skills = [
  { name: "HTML5", category: "Frontend", level: "Foundation", symbol: "5" },
  { name: "CSS3", category: "Frontend", level: "Foundation", symbol: "3" },
  { name: "JavaScript", category: "Frontend", level: "Developing", symbol: "JS" },
  { name: "React", category: "Frontend", level: "Developing", symbol: "⚛" },
  { name: "TypeScript", category: "Frontend", level: "Learning", symbol: "TS" },
  { name: "Python", category: "Backend", level: "Learning", symbol: "Py" },
  { name: "Node.js", category: "Backend", level: "Developing", symbol: "N" },
  { name: "Express.js", category: "Backend", level: "Learning", symbol: "Ex" },
  { name: "SQL", category: "Database", level: "Developing", symbol: "DB" },
  { name: "Git & GitHub", category: "Tools", level: "Developing", symbol: "Git" },
  { name: "VS Code", category: "Tools", level: "Used regularly", symbol: "VS" },
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <div className="skills-heading">
          <p className="section-label">02. MY TECHNICAL ARSENAL</p>

          <h2>
            Technologies I <span>Work With.</span>
          </h2>

          <p className="skills-description">
            My growing toolkit for designing, developing and building
            practical digital solutions.
          </p>
        </div>

        <div className="skills-filters">
          {skillCategories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "filter-button active" : "filter-button"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill) => (
            <article className="skill-card" key={skill.name}>
              <div className="skill-symbol">{skill.symbol}</div>

              <h3>{skill.name}</h3>

              <span className="skill-level">{skill.level}</span>

              <div className="skill-card-line"></div>
            </article>
          ))}
        </div>

        <div className="skills-note">
          <span>✳</span>
          <p>
            Always learning, always improving. My skills grow through
            practice, experimentation and building real projects.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
