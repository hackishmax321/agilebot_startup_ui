import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import About from './components/about';
import Header from './components/header';
import NavBar from './components/navbar';
import Services from './components/services';
import Skills from './components/skills';
import Works from './components/works';
import Home from './components/home';
import Footer from './components/footer';
import Projects from './components/projects/Index';
import Profile from './components/profile/Index';
import Chatbot from './components/chatbot';
import Dashboard from './components/dashboard';
import DashboardSummary from './components/dashboard/summary';
import DashboardProjects from './components/dashboard/projects';
import AuthPopup from './components/popup';
import { useState } from 'react';
import UserManagement from './components/dashboard/management';
import Calendar from './components/dashboard/calendar';
import Team from './components/dashboard/team';
import Settings from './components/dashboard/settings';

// Create a wrapper component to conditionally render NavBar
function AppContent() {
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith('/dashboard');
  const [showAuthPopup, setShowAuthPopup] = useState(false);
  const [logged, setLogged] = useState(false);
  const [username, setUsername] = useState('');

  const handleLoginSuccess = (token, user) => {
    console.log('Logged in successfully!', user);
    setLogged(true)
    setUsername(user.username);
    setShowAuthPopup(false);
    
  };

  const handleSignInClick = () => {
    setShowAuthPopup(true);
  };

  return (
    <>
      {!isDashboardRoute && <NavBar onSignInClick={handleSignInClick}
        isLoggedIn={logged}
          username={username}
          onLogout={() => {
            setLogged(false);
            setUsername('');
          }}
       />}
      <AuthPopup 
        isOpen={showAuthPopup}
        onClose={() => setShowAuthPopup(false)}
        onLoginSuccess={handleLoginSuccess}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Profile />} />
        <Route path="/services" element={<Services />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/works" element={<Projects />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path='' element={<DashboardSummary />} />
          <Route path='users' element={<UserManagement />} />
          <Route path='projects' element={<DashboardProjects />} />
          <Route path='calendar' element={<Calendar />} />
          <Route path='team' element={<Team />} />
          <Route path='settings' element={<Settings />} />
        </Route>
      </Routes>
      <Chatbot />
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="App">
      <Router>
        <AppContent />
      </Router>
    </div>
  );
}

export default App;