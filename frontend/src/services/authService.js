import api from './apiClient';
import { getErrorMessage } from '../lib/errors';
import logger from '../utils/logger';

export const authService = {
  async refreshAccessToken() {
    try {
      const response = await api.post('/auth/refresh', {});
      logger.debug('Token refresh successful');
      return response.data;
    } catch (error) {
      logger.error('Token refresh failed:', error);
      throw error;
    }
  },

  async signup(name, email, password, program, yearLevel) {
    try {
      const response = await api.post('/auth/signup', {
        name,
        email,
        password,
        program,
        yearLevel: parseInt(yearLevel)
      });
      
      logger.debug('Signup successful');
      return response.data;
    } catch (error) {
      const message = getErrorMessage(error, "We couldn't create your account. Please try again.");
      logger.error('Signup error:', message);
      throw new Error(message);
    }
  },

  async login(email, password) {
    try {
      const response = await api.post('/auth/login', {
        email,
        password
      });
      
      logger.debug('Login successful');
      return response.data;
    } catch (error) {
      const message = getErrorMessage(error, "We couldn't log you in. Please try again.");
      logger.error('Login error:', message);
      throw new Error(message);
    }
  },

  async logout() {
    try {
      await api.post('/auth/logout');
      logger.debug('Logout successful');
    } catch (error) {
      logger.error('Logout error:', error);
    }
  }
};
