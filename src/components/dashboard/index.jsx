import React from 'react';
import { Outlet } from 'react-router-dom';
import './index.css';
import SideNavigation from '../sidenav';

const Dashboard = () => {
  return (
    <div className="dashboard__container">
      <SideNavigation />
      
      <main className="dashboard__main">
        {/* <header className="dashboard__header">
          <h1 className="dashboard__title shine">ProjectFlow Dashboard</h1>
          <div className="dashboard__actions">
            <button className="btn">
              <span className="btn__shine">New Project</span>
            </button>
            <div className="icon__container">
              <i className="fas fa-bell"></i>
            </div>
          </div>
        </header> */}

        <div className="dashboard__content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;