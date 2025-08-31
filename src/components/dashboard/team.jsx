import React, { useState, useEffect } from 'react';
import { FiUsers, FiPlus, FiX, FiSearch, FiUserPlus } from 'react-icons/fi';

const Team = () => {
  const [projects, setProjects] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAddMember, setShowAddMember] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'Member' });

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedProjects = localStorage.getItem('projectsWithTeam');
    const savedTeam = localStorage.getItem('teamMembers');
    
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
    
    if (savedTeam) {
      setTeamMembers(JSON.parse(savedTeam));
    } else {
      // Default team members
      const defaultTeam = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Developer' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Designer' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Project Manager' },
        { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'QA Tester' },
        { id: 5, name: 'Alex Brown', email: 'alex@example.com', role: 'Developer' }
      ];
      setTeamMembers(defaultTeam);
      localStorage.setItem('teamMembers', JSON.stringify(defaultTeam));
    }
  }, []);

  // Sample projects (would come from API in real app)
  useEffect(() => {
    if (projects.length === 0) {
      const sampleProjects = [
        {
          id: 1,
          name: 'Website Redesign',
          team: []
        },
        {
          id: 2,
          name: 'Mobile App Development',
          team: []
        },
        {
          id: 3,
          name: 'Marketing Campaign',
          team: []
        }
      ];
      setProjects(sampleProjects);
      localStorage.setItem('projectsWithTeam', JSON.stringify(sampleProjects));
    }
  }, [projects]);

  const addTeamMember = () => {
    if (newMember.name && newMember.email) {
      const newId = teamMembers.length > 0 ? Math.max(...teamMembers.map(m => m.id)) + 1 : 1;
      const updatedMembers = [...teamMembers, { ...newMember, id: newId }];
      setTeamMembers(updatedMembers);
      localStorage.setItem('teamMembers', JSON.stringify(updatedMembers));
      setNewMember({ name: '', email: '', role: 'Member' });
      setShowAddMember(false);
    }
  };

  const assignMemberToProject = (memberId) => {
    if (!selectedProject) return;
    
    const updatedProjects = projects.map(project => {
      if (project.id === selectedProject.id) {
        // Check if member is already in the team
        if (!project.team.includes(memberId)) {
          return { ...project, team: [...project.team, memberId] };
        }
      }
      return project;
    });
    
    setProjects(updatedProjects);
    localStorage.setItem('projectsWithTeam', JSON.stringify(updatedProjects));
    
    // Update selected project
    setSelectedProject(updatedProjects.find(p => p.id === selectedProject.id));
  };

  const removeMemberFromProject = (memberId) => {
    if (!selectedProject) return;
    
    const updatedProjects = projects.map(project => {
      if (project.id === selectedProject.id) {
        return { ...project, team: project.team.filter(id => id !== memberId) };
      }
      return project;
    });
    
    setProjects(updatedProjects);
    localStorage.setItem('projectsWithTeam', JSON.stringify(updatedProjects));
    
    // Update selected project
    setSelectedProject(updatedProjects.find(p => p.id === selectedProject.id));
  };

  const filteredMembers = teamMembers.filter(member => 
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getMembersForProject = () => {
    if (!selectedProject) return [];
    return teamMembers.filter(member => selectedProject.team.includes(member.id));
  };

  const getAvailableMembers = () => {
    if (!selectedProject) return teamMembers;
    return teamMembers.filter(member => !selectedProject.team.includes(member.id));
  };

  return (
    <div className="team-container">
      <div className="team-header">
        <h2>
          <FiUsers className="header-icon" />
          Team Management
        </h2>
        <button 
          className="btn"
          onClick={() => setShowAddMember(true)}
        >
          <FiUserPlus className="btn-icon" />
          <span>Add Team Member</span>
        </button>
      </div>

      <div className="team-content">
        <div className="projects-section">
          <h3>Projects</h3>
          <div className="projects-list">
            {projects.map(project => (
              <div 
                key={project.id} 
                className={`project-item ${selectedProject?.id === project.id ? 'selected' : ''}`}
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-name">{project.name}</div>
                <div className="team-count">{project.team.length} members</div>
              </div>
            ))}
          </div>
        </div>

        <div className="team-section">
          {selectedProject ? (
            <>
              <div className="section-header">
                <h3>Team for {selectedProject.name}</h3>
                <div className="search-box">
                  <FiSearch className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search team members..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="current-team">
                <h4>Assigned Team Members</h4>
                {getMembersForProject().length > 0 ? (
                  <div className="members-grid">
                    {getMembersForProject().map(member => (
                      <div key={member.id} className="member-card">
                        <div className="member-info">
                          <div className="member-name">{member.name}</div>
                          <div className="member-role">{member.role}</div>
                          <div className="member-email">{member.email}</div>
                        </div>
                        <button 
                          className="remove-btn"
                          onClick={() => removeMemberFromProject(member.id)}
                        >
                          <FiX />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="empty-state">No team members assigned to this project yet.</p>
                )}
              </div>

              <div className="available-team">
                <h4>Available Team Members</h4>
                {getAvailableMembers().length > 0 ? (
                  <div className="members-grid">
                    {getAvailableMembers()
                      .filter(member => 
                        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        member.role.toLowerCase().includes(searchTerm.toLowerCase())
                      )
                      .map(member => (
                        <div key={member.id} className="member-card">
                          <div className="member-info">
                            <div className="member-name">{member.name}</div>
                            <div className="member-role">{member.role}</div>
                            <div className="member-email">{member.email}</div>
                          </div>
                          <button 
                            className="assign-btn"
                            onClick={() => assignMemberToProject(member.id)}
                          >
                            <FiPlus />
                          </button>
                        </div>
                      ))
                    }
                  </div>
                ) : (
                  <p className="empty-state">All team members are assigned to this project.</p>
                )}
              </div>
            </>
          ) : (
            <div className="select-project-prompt">
              <FiUsers size={48} />
              <h3>Select a project to manage its team</h3>
              <p>Choose a project from the list to view and assign team members.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Team Member Modal */}
      {showAddMember && (
        <div className="modal-overlay" onClick={() => setShowAddMember(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Team Member</h3>
              <button onClick={() => setShowAddMember(false)} className="modal-close">
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  value={newMember.name}
                  onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  value={newMember.email}
                  onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  value={newMember.role}
                  onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                >
                  <option value="Member">Member</option>
                  <option value="Developer">Developer</option>
                  <option value="Designer">Designer</option>
                  <option value="Project Manager">Project Manager</option>
                  <option value="QA Tester">QA Tester</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setShowAddMember(false)}
                >
                  Cancel
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary"
                  onClick={addTeamMember}
                  disabled={!newMember.name || !newMember.email}
                >
                  Add Member
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;