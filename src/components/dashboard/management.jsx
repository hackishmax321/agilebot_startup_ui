import React, { useState, useEffect } from 'react';
import UserService from '../../services/user.service';
import Notiflix from 'notiflix';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await UserService.getAllUsers();
      if (response.success) {
        setUsers(response.data);
      } else {
        setError('Failed to load users');
      }
    } catch (err) {
      setError('Error loading users');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveUser = async (userId, username) => {
    Notiflix.Confirm.show(
      'Confirm Removal',
      `Are you sure you want to remove user "${username}"? This action cannot be undone.`,
      'Yes',
      'No',
      async () => {
        try {
          const response = await UserService.deleteUser(userId);
          if (response.success) {
            Notiflix.Notify.success('User removed successfully');
            setUsers(users.filter(user => user._id !== userId));
          } else {
            Notiflix.Notify.failure('Failed to remove user');
          }
        } catch (err) {
          Notiflix.Notify.failure('Error removing user');
        }
      },
      () => {
        // Cancel callback
      },
      {
        titleColor: '#2c3e50',
        okButtonBackground: '#e74c3c',
        cancelButtonBackground: '#95a5a6'
      }
    );
  };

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

  const getRoleBadgeColor = (role) => {
    switch(role) {
      case 'super_admin':
        return { backgroundColor: '#ff6b6b', color: 'white' };
      case 'admin':
        return { backgroundColor: '#4ecdc4', color: 'white' };
      case 'user':
        return { backgroundColor: '#45b7d1', color: 'white' };
      default:
        return { backgroundColor: '#95a5a6', color: 'white' };
    }
  };

  if (loading) {
    return (
      <div className='dashboard__content'>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ fontSize: '18px', color: '#7f8c8d' }}>Loading users...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='dashboard__content'>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ color: '#e74c3c', marginBottom: '20px' }}>{error}</div>
          <button 
            onClick={loadUsers}
            style={{
              padding: '10px 20px',
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='dashboard__content'>
      <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ color: '#2c3e50', marginBottom: '10px' }}>User Management</h1>
          <p style={{ color: '#7f8c8d', margin: 0 }}>Manage all system users and their permissions</p>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '12px', 
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden'
        }}>
          <div style={{ 
            padding: '20px', 
            borderBottom: '1px solid #ecf0f1',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h2 style={{ margin: 0, color: '#2c3e50', fontSize: '18px' }}>All Users ({users.length})</h2>
            <button 
              onClick={loadUsers}
              style={{
                padding: '8px 16px',
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Refresh
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', borderBottom: '2px solid #e1e5e9' }}>User</th>
                  <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', borderBottom: '2px solid #e1e5e9' }}>Email</th>
                  <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', borderBottom: '2px solid #e1e5e9' }}>Role</th>
                  <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#2c3e50', borderBottom: '2px solid #e1e5e9' }}>Status</th>
                  <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#2c3e50', borderBottom: '2px solid #e1e5e9' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                    <td style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img 
                          src={user.avatar || 'https://cdn-icons-png.flaticon.com/512/4715/4715330.png'} 
                          alt={user.username}
                          style={{ 
                            width: '40px', 
                            height: '40px', 
                            borderRadius: '50%', 
                            objectFit: 'cover' 
                          }} 
                        />
                        <div>
                          <div style={{ fontWeight: '600', color: '#2c3e50' }}>{user.username}</div>
                          <div style={{ fontSize: '12px', color: '#7f8c8d' }}>
                            Joined: {new Date(user.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '16px', color: '#2c3e50' }}>{user.email}</td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        ...getRoleBadgeColor(user.role)
                      }}>
                        {formatRole(user.role)}
                      </span>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        backgroundColor: user.is_active ? '#d4edda' : '#f8d7da',
                        color: user.is_active ? '#155724' : '#721c24'
                      }}>
                        {user.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      <button
                        onClick={() => handleRemoveUser(user._id, user.username)}
                        disabled={user.role === 'super_admin'} // Prevent removing super admins
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#e74c3c',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: user.role === 'super_admin' ? 'not-allowed' : 'pointer',
                          opacity: user.role === 'super_admin' ? 0.5 : 1,
                          fontSize: '12px'
                        }}
                        title={user.role === 'super_admin' ? 'Cannot remove super admin' : 'Remove user'}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {users.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
              No users found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserManagement;