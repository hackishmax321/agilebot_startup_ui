import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiHome, FiUsers, FiFolder, FiCalendar, FiSettings, FiPieChart, FiUserPlus, FiLogOut } from 'react-icons/fi';
import './index.css';

const SideNavigation = () => {
  const navigate = useNavigate();
  
  // Get user data from localStorage
  const username = localStorage.getItem('username') || 'Guest User';
  const avatarUrl = localStorage.getItem('avatar') || 'https://cdn-icons-png.flaticon.com/512/4715/4715330.png';
  const role = localStorage.getItem('role') || 'user';
  const token = localStorage.getItem('token');
  
  // Check if user is admin or super admin
  const isAdmin = role === 'admin' || role === 'super_admin';

  // Format role for display
  const formatRole = (role) => {
    switch(role) {
      case 'super_admin':
        return 'Super Admin';
      case 'admin':
        return 'Administrator';
      case 'user':
        return 'User';
      default:
        return role;
    }
  };

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    localStorage.removeItem('avatar');
    localStorage.removeItem('role');
    localStorage.removeItem('token');
    
    // Redirect to login page
    navigate('/');
    window.location.reload(); 
  };

  return (
    <aside className="sidenav">
      <div className="sidenav__logo">
        <span className="g-text">AgileBot</span>
      </div>
      
      <nav className="sidenav__menu">
        <ul>
          <li>
            <Link to="/dashboard" className="sidenav__link">
              <FiPieChart className="sidenav__icon" />
              <span>Summary</span>
            </Link>
          </li>
          <li>
            <Link to="/dashboard/projects" className="sidenav__link">
              <FiFolder className="sidenav__icon" />
              <span>Projects</span>
            </Link>
          </li>
          <li>
            <Link to="/dashboard/team" className="sidenav__link">
              <FiUsers className="sidenav__icon" />
              <span>Team</span>
            </Link>
          </li>
          
          {/* User Management - Only show for admins */}
          {isAdmin && (
            <li>
              <Link to="/dashboard/users" className="sidenav__link">
                <FiUserPlus className="sidenav__icon" />
                <span>User Management</span>
              </Link>
            </li>
          )}
          
          <li>
            <Link to="/dashboard/calendar" className="sidenav__link">
              <FiCalendar className="sidenav__icon" />
              <span>Calendar</span>
            </Link>
          </li>
          <li>
            <Link to="/dashboard/settings" className="sidenav__link">
              <FiSettings className="sidenav__icon" />
              <span>Settings</span>
            </Link>
          </li>
        </ul>
      </nav>
      
      <div className="sidenav__footer">
        <div className="sidenav__user">
          <div className="sidenav__avatar">
            <img src={avatarUrl} alt="User" />
          </div>
          <div className="sidenav__user-info">
            <span className="line__clamp__1">{username}</span>
            <span className="text__muted">{formatRole(role)}</span>
          </div>
        </div>
        
        {/* Logout Button */}
        <button 
          className="sidenav__logout-btn"
          onClick={handleLogout}
          title="Logout"
        >
          <FiLogOut className="sidenav__icon" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default SideNavigation;