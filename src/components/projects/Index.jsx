import React from 'react';
import './index.css';
import { FiGithub, FiExternalLink, FiChevronRight } from 'react-icons/fi';
import projects from '../../data/Projects'; // Import My Projects data

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-header">
        <h2 className="section-title">
          <span className="text-gradient">Project Archive</span>
        </h2>
        <p className="section-subtitle">Detailed view of all my projects</p>
      </div>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-tech">
                {project.tags.map((tag, index) => (
                  <span key={index} className="tech-tag">{tag}</span>
                ))}
              </div>

              <div className="project-links">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="project-link"
                >
                  <FiGithub className="link-icon" /> View Code
                  <FiChevronRight className="arrow-icon" />
                </a>
                <a 
                  href={project.live} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="project-link"
                >
                  <FiExternalLink className="link-icon" /> Live Demo
                  <FiChevronRight className="arrow-icon" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;