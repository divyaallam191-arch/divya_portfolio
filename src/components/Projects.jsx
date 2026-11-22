import { useState } from 'react';

const projects = [
  {
    number: "01",
    name: "ReplyPilot",
    category: "AI / FULL STACK",
    description:
      "An AI-powered email assistant that generates contextual email replies using a Spring Boot backend and Gemini API.",
    technologies: ["Java", "Spring Boot", "React", "Gemini API"],
    live: "https://replypilot-frontend.onrender.com/",
  },
  {
    number: "02",
    name: "DevTrack",
    category: "BACKEND ENGINEERING",
    description:
      "A developer productivity application focused on authentication, secure APIs and structured backend development.",
    technologies: ["Java", "Spring Boot", "JWT", "MySQL"],
    live: "https://devtrack19.onrender.com/",
   
  },
  
{
  number: "03",
  name: "URLShortener",
  category: "BACKEND DEVELOPMENT",
  description:
    "A URL shortening application built with Spring Boot and Thymeleaf, allowing users to convert long URLs into shorter, manageable links.",
  technologies: ["Java", "Spring Boot", "Thymeleaf", "HTML", "CSS"],
  live: "https://urlshortener-16kl.onrender.com/",
  
}

];

function Projects() {

  return (
    <section className="projects" id="projects">

      <div className="projects-header">
        <span>03 / SELECTED WORK</span>
        <span>A COLLECTION OF BUILDS</span>
      </div>

      <div className="projects-title">
        <h2>Selected<br />works<span>.</span></h2>
        <p>
          A collection of things I've built,
          experimented with and learned from.
        </p>
      </div>

      <div className="projects-list">

        {projects.map((project) => (
          <article
            className="project-item"
            key={project.number}
          >

            <div className="project-number">
              {project.number}
            </div>

            <div className="project-info">

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

            </div>

            
<div className="project-action">

  <span className="project-status">
    {project.status}
  </span>

  <div className="project-links">

    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
      >
        GitHub ↗
      </a>
    )}

    {project.live && (
      <a
        href={project.live}
        target="_blank"
        rel="noreferrer"
      >
        Live Demo ↗
      </a>
    )}

  </div>

</div>


          </article>
        ))}

      </div>

      <div className="projects-footer">
        <span>MORE EXPERIMENTS COMING SOON</span>
        <span>END OF INDEX / 003</span>
      </div>

    </section>
  );
}

export default Projects;
