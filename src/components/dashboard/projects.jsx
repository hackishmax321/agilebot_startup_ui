import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiClock, FiUsers, FiBarChart2, FiMoreVertical, FiX, FiPlus, FiAlertCircle } from 'react-icons/fi';
import './index.css';
import Variables from '../../data/Env';

const DashboardProjects = () => {
  const [projects, setProjects] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const username = localStorage.getItem('username') || 'Guest User';
  const email = localStorage.getItem('email') || 'guest@example.com';
  const token = localStorage.getItem('token');
  
  // Form state
  const [newProject, setNewProject] = useState({
    name: '',
    start_date: '',
    end_date: '',
    description: '',
    status: 'planned',
    created_by: email
  });
  
  

  // Check if user is authenticated
  useEffect(() => {
    if (!token) {
      setError('Authentication required. Please log in.');
      setIsLoading(false);
      // Redirect to login after 2 seconds
      setTimeout(() => navigate('/login'), 2000);
      return;
    }
    fetchProjects();
  }, [token, navigate]);

  const fetchProjects = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await fetch(`${Variables.SERVER}/api/my-projects`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setProjects(data.data || []);
      } else if (response.status === 401) {
        setError('Session expired. Please log in again.');
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('email');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError('Failed to fetch projects. Please try again.');
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
      setError('Network error. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await fetch(`${Variables.SERVER}/api/projects`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newProject)
      });
      
      const responseData = await response.json();
      
      if (response.ok) {
        setProjects([...projects, responseData.data]);
        setShowCreateModal(false);
        setNewProject({
          name: '',
          start_date: '',
          end_date: '',
          description: '',
          status: 'planned'
        });
      } else if (response.status === 401) {
        setError('Session expired. Please log in again.');
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('email');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(responseData.message || 'Failed to create project');
      }
    } catch (error) {
      console.error('Error creating project:', error);
      setError('Network error. Please try again.');
    }
  };

  const handleStatusChange = async (projectId, newStatus) => {
    try {
      setError('');
      const response = await fetch(`${Variables.SERVER}/api/projects/${projectId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          status: newStatus
        })
      });
      
      if (response.ok) {
        setProjects(projects.map(project => 
          project._id === projectId 
            ? {...project, status: newStatus} 
            : project
        ));
      } else if (response.status === 401) {
        setError('Session expired. Please log in again.');
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('email');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError('Failed to update project status');
      }
    } catch (error) {
      console.error('Error updating project status:', error);
      setError('Network error. Please try again.');
    }
  };

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.status === filter);

  if (isLoading) {
    return (
      <div className="projects__container">
        <div className="loading__spinner">Loading projects...</div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="projects__container">
        <div className="auth__error">
          <FiAlertCircle size={48} />
          <h3>Authentication Required</h3>
          <p>Please log in to access projects</p>
          <button onClick={() => navigate('/login')} className="btn btn--primary">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="projects__container">
      {error && (
        <div className="error__message">
          <FiAlertCircle className="error__icon" />
          <span>{error}</span>
          <button onClick={() => setError('')} className="error__close">×</button>
        </div>
      )}
      
      <div className="projects__header">
        <h2 className="projects__title">All Projects</h2>
        <div className="projects__filter">
          <select 
            className="projects__filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="planned">Planned</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button 
            className="btn"
            onClick={() => setShowCreateModal(true)}
          >
            <FiPlus className="btn__icon" />
            <span className="btn__shine">New Project</span>
          </button>
        </div>
      </div>

      <div className="projects__grid">
        {filteredProjects.length === 0 ? (
          <div className="projects__empty">
            <FiBarChart2 size={64} />
            <h3>No Projects Found</h3>
            <p>Get started by creating your first project</p>
            <button 
              className="btn btn--primary"
              onClick={() => setShowCreateModal(true)}
            >
              Create Project
            </button>
          </div>
        ) : (
          filteredProjects.map(project => (
            <div key={project._id} className={`project__card project--${project.status}`}>
              <div className="project__header">
                <h3 className="project__title">{project.name}</h3>
                <div className="project__dropdown">
                  <button className="project__menu">
                    <FiMoreVertical />
                  </button>
                  <div className="project__dropdown-content">
                    <select
                      value={project.status}
                      onChange={(e) => handleStatusChange(project._id, e.target.value)}
                      className="status__select"
                    >
                      <option value="planned">Planned</option>
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <p className="project__description">{project.description}</p>
              
              <div className="project__progress">
                <div className="progress__bar">
                  <div 
                    className="progress__fill" 
                    style={{ width: `${project.progress || 0}%` }}
                  ></div>
                </div>
                <span className="progress__value">{project.progress || 0}%</span>
              </div>
              
              <div className="project__meta">
                <div className="meta__item">
                  <FiClock className="meta__icon" />
                  <span>Start: {project.start_date}</span>
                </div>
                <div className="meta__item">
                  <FiClock className="meta__icon" />
                  <span>End: {project.end_date}</span>
                </div>
                <div className="meta__item">
                  <FiUsers className="meta__icon" />
                  <span>{project.team_members?.length || 0} members</span>
                </div>
              </div>
              
              <div className="project__footer">
                <Link to={`/projects/${project._id}`} className="project__link">
                  View Details
                </Link>
                <div className={`project__status project__status--${project.status}`}>
                  {project.status}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create Project Modal */}
      {showCreateModal && (
        <div className="modal__overlay">
          <div className="modal__content">
            <div className="modal__header">
              <h3>Create New Project</h3>
              <button 
                className="modal__close"
                onClick={() => setShowCreateModal(false)}
              >
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleCreateProject} className="project__form">
              <div className="form__group">
                <label htmlFor="name">Project Name *</label>
                <input
                  type="text"
                  id="name"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  required
                />
              </div>
              
              <div className="form__group">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  required
                  rows="3"
                />
              </div>
              
              <div className="form__row">
                <div className="form__group">
                  <label htmlFor="start_date">Start Date *</label>
                  <input
                    type="date"
                    id="start_date"
                    value={newProject.start_date}
                    onChange={(e) => setNewProject({...newProject, start_date: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form__group">
                  <label htmlFor="end_date">End Date *</label>
                  <input
                    type="date"
                    id="end_date"
                    value={newProject.end_date}
                    onChange={(e) => setNewProject({...newProject, end_date: e.target.value})}
                    required
                  />
                </div>
              </div>
              
              <div className="form__group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  value={newProject.status}
                  onChange={(e) => setNewProject({...newProject, status: e.target.value})}
                >
                  <option value="planned">Planned</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              
              <div className="form__actions">
                <button 
                  type="button" 
                  className="btn btn--secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary">
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardProjects;