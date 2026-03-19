import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Personal Portfolio Website',
      description: 'A responsive React web portfolio showcasing profile, skills, and learning highlights.',
      role: 'Front-end developer',
      technologies: 'React, CSS, Vite, React Router',
      link: '#'
    },
    {
      title: 'To-do List App',
      description: 'A user-friendly task manager with persistent state and local storage.',
      role: 'Full-stack developer (UI + local data storage)',
      technologies: 'HTML, CSS, JavaScript',
      link: '#'
    },
    {
      title: 'API Service Demo',
      description: 'A simple backend route for fetching mock data and JSON responses.',
      role: 'Backend setup and API design',
      technologies: 'Node.js, Express, REST API',
      link: '#'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p><strong>Role:</strong> {project.role}</p>
              <p><strong>Technologies:</strong> {project.technologies}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;