import React, { useState, useRef } from 'react';
import './index.css';
import UserService from '../../services/user.service';

const AuthPopup = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user',
    avatar: 'https://cdn-icons-png.flaticon.com/512/4715/4715330.png'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check file type and size
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      setError('Image size must be less than 5MB');
      return;
    }

    setUploading(true);
    setError('');

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "gtnnidje");

    try {
      const response = await fetch("https://api.cloudinary.com/v1_1/dkox7lwxe/image/upload", {
        method: "POST",
        body: data,
      });

      const cloudinaryData = await response.json();
      if (cloudinaryData.secure_url) {
        setFormData(prev => ({ ...prev, avatar: cloudinaryData.secure_url }));
        setSuccess('Avatar uploaded successfully!');
      } else {
        setError('Failed to upload avatar');
      }
    } catch (err) {
      setError('Error uploading avatar. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isLoginForm) {
        // Handle login
        const response = await UserService.login({
          email: formData.email,
          password: formData.password
        });
        
        if (response.success) {
          console.log(response.data.access_token);
          UserService.setAuthHeader(response.data.access_token);
          localStorage.setItem('username', response.data.user.username);
          localStorage.setItem('email', response.data.user.email);
          localStorage.setItem('token', response.data.access_token);
          localStorage.setItem('avatar', response.data.user.avatar || 'https://cdn-icons-png.flaticon.com/512/4715/4715330.png');
          localStorage.setItem('role', response.data.user.role || 'user');
          onLoginSuccess(response.data.access_token, response.data.user);
          onClose();
        } else {
          setError(response.message || 'Login failed');
        }
      } else {
        // Handle registration
        const registrationData = {
          username: formData.username,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          avatar: formData.avatar
        };

        console.log(registrationData)

        const response = await UserService.register(registrationData);
        
        if (response.success) {
          setSuccess('Registration successful! Please login.');
          setIsLoginForm(true);
          setFormData(prev => ({ 
            ...prev, 
            password: '',
            username: '',
            role: 'user',
            avatar: 'https://cdn-icons-png.flaticon.com/512/4715/4715330.png'
          }));
        } else {
          setError(response.message || 'Registration failed');
        }
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleForm = () => {
    setIsLoginForm(!isLoginForm);
    setError('');
    setSuccess('');
    setFormData({
      username: '',
      email: '',
      password: '',
      role: 'user',
      avatar: 'https://cdn-icons-png.flaticon.com/512/4715/4715330.png'
    });
  };

  return (
    <div className={`auth-popup ${isOpen ? 'active' : ''}`}>
      <div className="auth-container card">
        <button className="auth-close-btn" onClick={onClose}>
          &times;
        </button>
        
        <div className="auth-header">
          <h2 className="auth-title">
            {isLoginForm ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="auth-subtitle">
            {isLoginForm ? 'Sign in to continue' : 'Join us today'}
          </p>
        </div>

        {error && <div className="auth-error">{error}</div>}
        {success && <div className="auth-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          {!isLoginForm && (
            <>
              {/* Avatar Upload Section */}
              <div className="auth-form-group">
                <label className="auth-form-label">Profile Picture</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                  <img 
                    src={formData.avatar} 
                    alt="Avatar preview" 
                    style={{ 
                      width: '60px', 
                      height: '60px', 
                      borderRadius: '50%', 
                      objectFit: 'cover',
                      border: '2px solid #e1e5e9'
                    }} 
                  />
                  <div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleAvatarUpload}
                      accept="image/*"
                      style={{ display: 'none' }}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                      style={{
                        padding: '8px 16px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: uploading ? 'not-allowed' : 'pointer',
                        fontSize: '14px'
                      }}
                    >
                      {uploading ? 'Uploading...' : 'Choose Image'}
                    </button>
                    <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                      Max 5MB • JPG, PNG, GIF
                    </p>
                  </div>
                </div>
              </div>

              <div className="auth-form-group">
                <label className="auth-form-label">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="auth-form-input"
                  placeholder="Enter your username"
                  required
                />
              </div>

              {/* Role Selection */}
              <div className="auth-form-group">
                <label className="auth-form-label">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="auth-form-input"
                  style={{ padding: '12px' }}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
                <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                  Select your role (default: User)
                </p>
              </div>
            </>
          )}

          <div className="auth-form-group">
            <label className="auth-form-label">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="auth-form-input"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-form-label">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="auth-form-input"
              placeholder="Enter your password"
              required
              minLength="6"
            />
          </div>

          <div className="auth-form-footer">
            <button 
              type="submit" 
              className="auth-btn"
              disabled={loading || uploading}
            >
              {loading ? (
                'Processing...'
              ) : isLoginForm ? (
                'Sign In'
              ) : (
                'Sign Up'
              )}
            </button>

            <p style={{ marginTop: '15px' }}>
              {isLoginForm ? "Don't have an account?" : "Already have an account?"}
              <button 
                type="button" 
                className="auth-switch-btn"
                onClick={toggleForm}
                disabled={loading || uploading}
              >
                {isLoginForm ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthPopup;