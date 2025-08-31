import axios from 'axios';
import Variables from '../data/Env';

const API_BASE = Variables.SERVER+'/api';

class UserService {
  // Set JWT token to headers
  static setAuthHeader(token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  // Clear JWT token from headers
  static clearAuthHeader() {
    delete axios.defaults.headers.common['Authorization'];
  }

  // Register a new user
  static async register({ username, email, password, avatar, role }) {
    try {
      console.log({
        username,
        email,
        password,
        avatar,
        role
      });
      const response = await axios.post(`${API_BASE}/auth/register`, {
        username,
        email,
        password,
        avatar,
        role
      });

      return response.data;
    } catch (error) {
      return error.response?.data || { success: false, message: 'Registration failed' };
    }
  }

  // Login
  static async login({ email, password }) {
    try {
      const response = await axios.post(`${API_BASE}/auth/login`, {
        email,
        password,
      });
      return response.data;
    } catch (error) {
      return error.response?.data || { success: false, message: 'Login failed' };
    }
  }

  // Get all users (requires JWT)
  static async getAllUsers() {
    try {
      const response = await axios.get(`${API_BASE}/users`);
      return response.data;
    } catch (error) {
      return error.response?.data || { success: false, message: 'Failed to fetch users' };
    }
  }

  // Get user by ID
  static async getUserById(userId) {
    try {
      const response = await axios.get(`${API_BASE}/users/${userId}`);
      return response.data;
    } catch (error) {
      return error.response?.data || { success: false, message: 'User not found' };
    }
  }

  // Get user by email
  static async getUserByEmail(email) {
    try {
      const response = await axios.get(`${API_BASE}/users/email/${email}`);
      return response.data;
    } catch (error) {
      return error.response?.data || { success: false, message: 'User not found' };
    }
  }

  // Get user by username
  static async getUserByUsername(username) {
    try {
      const response = await axios.get(`${API_BASE}/users/username/${username}`);
      return response.data;
    } catch (error) {
      return error.response?.data || { success: false, message: 'User not found' };
    }
  }

  // Delete user by ID (requires JWT)
  static async deleteUser(userId) {
    try {
      const response = await axios.delete(`${API_BASE}/users/${userId}`);
      return response.data;
    } catch (error) {
      return error.response?.data || { success: false, message: 'Failed to delete user' };
    }
  }
}

export default UserService;
