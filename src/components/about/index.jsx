import React from 'react';
import './index.css';
import { FiAward, FiBriefcase, FiUsers, FiBarChart2 } from 'react-icons/fi';
import { FaChartLine, FaProjectDiagram } from 'react-icons/fa';

function About() {
  return (
    <section className="about section__wrapper" id="about">
      <div className="section__header">
        <h2 className="section__title">
          <span className="text-gradient">About AgileBot</span>
        </h2>
        <p className="section__subtitle">Streamline your workflow with our platform</p>
      </div>

      <div className="about__container">
        <div className="about__image">
          <div className="image__wrapper">
            <div className="glow__effect"></div>
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
              alt="Project Management Dashboard" 
              className="profile__image"
            />
          </div>
        </div>

        <div className="about__content">
          <div className="about__cards">
            <div className="about__card">
              <FiAward className="about__icon" />
              <h5>Trusted By</h5>
              <small>500+ Companies</small>
            </div>

            <div className="about__card">
              <FaProjectDiagram className="about__icon" />
              <h5>Projects</h5>
              <small>10,000+ Managed</small>
            </div>

            <div className="about__card">
              <FiUsers className="about__icon" />
              <h5>Users</h5>
              <small>50,000+ Active</small>
            </div>
          </div>

          <p className="about__text">
            ProjectFlow is a comprehensive project management platform designed to help teams collaborate 
            more effectively and deliver projects on time. Our solution brings together task management, 
            team collaboration, and progress tracking in one intuitive interface.
          </p>

          <p className="about__text">
            Built with <span className="highlight">scalability</span> and <span className="highlight">user experience</span> in mind, 
            ProjectFlow adapts to your workflow whether you're managing a small team or coordinating 
            complex enterprise projects across multiple departments.
          </p>

          <div className="tech__stack">
            <h4>Key Features:</h4>
            <div className="tech__items">
              <div className="tech__item">
                <FaChartLine className="tech__icon" />
                <span>Real-time Analytics</span>
              </div>
              <div className="tech__item">
                <FiBarChart2 className="tech__icon" />
                <span>Task Automation</span>
              </div>
              <div className="tech__item">
                <FiUsers className="tech__icon" />
                <span>Team Collaboration</span>
              </div>
              <div className="tech__item">
                <i className="devicon-trello-plain"></i>
                <span>Kanban Boards</span>
              </div>
              <div className="tech__item">
                <i className="devicon-slack-plain"></i>
                <span>Integration</span>
              </div>
              <div className="tech__item">
                <i className="devicon-github-plain"></i>
                <span>Version Control</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;