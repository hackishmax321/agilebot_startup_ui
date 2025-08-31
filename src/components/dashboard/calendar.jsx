import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight, FiCalendar, FiClock, FiAlertCircle, FiLoader } from 'react-icons/fi';
import Variables from '../../data/Env';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [view, setView] = useState('month');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username') || 'Guest User';

  // Fetch projects from server
  useEffect(() => {
    if (!token) {
      setError('Authentication required. Please log in.');
      setIsLoading(false);
      setTimeout(() => navigate('/login'), 2000);
      return;
    }
    fetchProjects();
  }, [token, navigate]);

  const fetchProjects = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await fetch(`${Variables.SERVER}/api/projects`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        // Map server projects to calendar format with colors based on status
        const formattedProjects = (data.data || []).map(project => ({
          id: project._id,
          name: project.name,
          start_date: project.start_date,
          end_date: project.end_date,
          status: project.status,
          description: project.description,
          color: getColorByStatus(project.status),
          created_by: project.created_by,
          team_members: project.team_members || []
        }));
        setProjects(formattedProjects);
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

  // Get color based on project status
  const getColorByStatus = (status) => {
    switch (status) {
      case 'planned': return '#10b981'; // Green
      case 'ongoing': return '#4f46e5'; // Indigo
      case 'completed': return '#f59e0b'; // Amber
      case 'cancelled': return '#ef4444'; // Red
      default: return '#6b7280'; // Gray
    }
  };

  // Navigation functions
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Get days in month
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get first day of month
  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  // Check if a date is within a project's timeline
  const getProjectsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return projects.filter(project => {
      return dateStr >= project.start_date && dateStr <= project.end_date;
    });
  };

  // Format date for display
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push({ date: null, projects: [] });
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const projectsForDay = getProjectsForDate(date);
      days.push({ date, projects: projectsForDay });
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();
  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  if (isLoading) {
    return (
      <div className="calendar-container">
        <div className="loading-spinner">
          <FiLoader className="spinner-icon" />
          <p>Loading projects...</p>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="calendar-container">
        <div className="auth-error">
          <FiAlertCircle size={48} />
          <h3>Authentication Required</h3>
          <p>Please log in to view the calendar</p>
          <button onClick={() => navigate('/login')} className="btn btn-primary">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="calendar-container">
      {error && (
        <div className="error-message">
          <FiAlertCircle className="error-icon" />
          <span>{error}</span>
          <button onClick={() => setError('')} className="error-close">×</button>
        </div>
      )}
      
      <div className="calendar-header">
        <h2>
          <FiCalendar className="header-icon" />
          Project Calendar
        </h2>
        <div className="calendar-controls">
          <div className="view-toggle">
            <button 
              className={view === 'month' ? 'active' : ''}
              onClick={() => setView('month')}
            >
              Month
            </button>
            <button 
              className={view === 'week' ? 'active' : ''}
              onClick={() => setView('week')}
            >
              Week
            </button>
          </div>
          <div className="navigation">
            <button onClick={goToPreviousMonth} className="nav-button">
              <FiChevronLeft />
            </button>
            <button onClick={goToToday} className="today-button">
              Today
            </button>
            <button onClick={goToNextMonth} className="nav-button">
              <FiChevronRight />
            </button>
          </div>
          <h3 className="current-month">{monthName}</h3>
        </div>
      </div>

      <div className="calendar-grid">
        {/* Day headers */}
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="day-header">
            {day}
          </div>
        ))}
        
        {/* Calendar days */}
        {calendarDays.map((day, index) => (
          <div 
            key={index} 
            className={`calendar-day ${day.date ? '' : 'empty'} ${day.date && day.date.toDateString() === new Date().toDateString() ? 'today' : ''}`}
          >
            {day.date && (
              <>
                <div className="day-number">{day.date.getDate()}</div>
                <div className="day-projects">
                  {day.projects.slice(0, 2).map(project => (
                    <div 
                      key={project.id} 
                      className="project-bar"
                      style={{ backgroundColor: project.color }}
                      onClick={() => setSelectedProject({ ...project, date: formatDate(day.date) })}
                      title={project.name}
                    >
                      <span className="project-bar-text">{project.name}</span>
                    </div>
                  ))}
                  {day.projects.length > 2 && (
                    <div className="more-projects">+{day.projects.length - 2} more</div>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedProject.name}</h3>
              <button onClick={() => setSelectedProject(null)} className="modal-close">
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="project-detail">
                <div className="detail-item">
                  <FiCalendar className="detail-icon" />
                  <span>{selectedProject.date}</span>
                </div>
                <div className="detail-item">
                  <FiClock className="detail-icon" />
                  <span>{selectedProject.start_date} to {selectedProject.end_date}</span>
                </div>
                <div className="detail-item">
                  <div 
                    className="status-badge"
                    style={{ 
                      backgroundColor: selectedProject.color,
                      color: 'white'
                    }}
                  >
                    {selectedProject.status}
                  </div>
                </div>
                {selectedProject.description && (
                  <div className="detail-item">
                    <p className="project-description">{selectedProject.description}</p>
                  </div>
                )}
                <div className="detail-item">
                  <strong>Created by:</strong> {selectedProject.created_by}
                </div>
                {selectedProject.team_members && selectedProject.team_members.length > 0 && (
                  <div className="detail-item">
                    <strong>Team members:</strong> {selectedProject.team_members.length}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="calendar-legend">
        <h4>Project Status</h4>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#4f46e5' }}></div>
            <span>Ongoing</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#10b981' }}></div>
            <span>Planned</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#f59e0b' }}></div>
            <span>Completed</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#ef4444' }}></div>
            <span>Cancelled</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;