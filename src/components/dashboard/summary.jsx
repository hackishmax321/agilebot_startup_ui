import React from 'react';
import './index.css';

const DashboardSummary = () => {
  // Get user data from localStorage with new fields
  const username = localStorage.getItem('username') || 'Guest User';
  const email = localStorage.getItem('email') || 'guest@example.com';
  const avatarUrl = localStorage.getItem('avatar') || 'https://cdn-icons-png.flaticon.com/512/4715/4715330.png';
  const role = localStorage.getItem('role') || 'user';
  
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

  // Get user-specific stats based on role
  const getUserStats = () => {
    switch(role) {
      case 'super_admin':
        return { projects: 42, team: 35, tasks: 256 };
      case 'admin':
        return { projects: 24, team: 18, tasks: 127 };
      case 'user':
        return { projects: 8, team: 5, tasks: 42 };
      default:
        return { projects: 24, team: 18, tasks: 127 };
    }
  };

  const userStats = getUserStats();

  return (
    <div className='dashboard__content'>
      {/* Profile Card */}
      <div className="profile__card">
        <div className="profile__header">
          <img src={avatarUrl} alt="User Avatar" className="profile__avatar" />
          <div className="profile__info">
            <h2 className="profile__name">{username}</h2>
            <p className="profile__email">{email}</p>
            <span className={`profile__role profile__role--${role}`}>
              {formatRole(role)}
            </span>
          </div>
        </div>
        <div className="profile__stats">
          <div className="profile__stat">
            <span className="stat__value">{userStats.projects}</span>
            <span className="stat__label">Projects</span>
          </div>
          <div className="profile__stat">
            <span className="stat__value">{userStats.team}</span>
            <span className="stat__label">Team</span>
          </div>
          <div className="profile__stat">
            <span className="stat__value">{userStats.tasks}</span>
            <span className="stat__label">Tasks</span>
          </div>
        </div>
      </div>

      {/* Status Cards */}
      <div className='cards__container'>
        <div className="dashboard__card">
          <div className="dashboard__card-header">
            <h3 className="dashboard__card-title">Active Projects</h3>
            <span className="status__indicator status--success"></span>
          </div>
          <div className="dashboard__card-value">{userStats.projects}</div>
          <div className="dashboard__card-footer">
            <span className="text__muted">
              {role === 'super_admin' ? '+12 from last week' : 
               role === 'admin' ? '+5 from last week' : '+2 from last week'}
            </span>
          </div>
        </div>

        <div className="dashboard__card">
          <div className="dashboard__card-header">
            <h3 className="dashboard__card-title">Team Members</h3>
            <span className="status__indicator status--warning"></span>
          </div>
          <div className="dashboard__card-value">{userStats.team}</div>
          <div className="dashboard__card-footer">
            <span className="text__muted">
              {role === 'super_admin' ? '5 new hires' : 
               role === 'admin' ? '2 new hires' : '1 new member'}
            </span>
          </div>
        </div>

        <div className="dashboard__card">
          <div className="dashboard__card-header">
            <h3 className="dashboard__card-title">Tasks Completed</h3>
            <span className="status__indicator status--danger"></span>
          </div>
          <div className="dashboard__card-value">{userStats.tasks}</div>
          <div className="dashboard__card-footer">
            <span className="text__muted">
              {role === 'super_admin' ? '85% of total' : 
               role === 'admin' ? '72% of total' : '68% of total'}
            </span>
          </div>
        </div>

        <div className="dashboard__card">
          <div className="dashboard__card-header">
            <h3 className="dashboard__card-title">Upcoming Deadlines</h3>
            <span className="status__indicator status--success"></span>
          </div>
          <div className="dashboard__card-value">
            {role === 'super_admin' ? 15 : role === 'admin' ? 8 : 3}
          </div>
          <div className="dashboard__card-footer">
            <span className="text__muted">
              {role === 'super_admin' ? 'This month' : 
               role === 'admin' ? 'This week' : 'Today'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardSummary;