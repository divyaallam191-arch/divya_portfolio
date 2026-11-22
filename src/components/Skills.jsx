
const skillGroups = [
  {
    number: "01",
    category: "LANGUAGES",
    skills: ["Java", "JavaScript", "Python"]
  },
  {
    number: "02",
    category: "BACKEND",
    skills: ["Spring Boot", "REST APIs", "Spring Security", "JPA"]
  },
  {
    number: "03",
    category: "FRONTEND",
    skills: ["HTML5", "CSS3", "React"]
  },
  {
    number: "04",
    category: "TOOLS & DATABASES",
    skills: ["MySQL","Intellij IDEA", "GitHub", "Docker", "Postman"]
  }
];

function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-header">
        <span>04 / TECHNICAL INDEX</span>
        <span>TOOLS OF THE TRADE</span>
      </div>

      <div className="skills-heading">
        <h2>
          My technical
          <br />
          vocabulary<span>.</span>
        </h2>

        <p>
          Technologies I use to build,
          experiment and bring ideas to life.
        </p>
      </div>

      <div className="skills-list">

        {skillGroups.map((group) => (
          <div className="skill-group" key={group.number}>

            <span className="skill-number">
              {group.number}
            </span>

            <h3>{group.category}</h3>

            <div className="skill-items">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;
