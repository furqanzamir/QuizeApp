
import { User, Attempt } from '../types';

const USERS_KEY = 'devquiz_users';
const SESSION_KEY = 'devquiz_session';
const ADMIN_PASSWORD = 'admin123'; // Standard default for restricted access

export const storageService = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUsers: (users: User[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  generateUsername: (fullName: string): string => {
    const users = storageService.getUsers();
    let base = fullName.toLowerCase().trim().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
    if (!base || base === 'admin') base = 'user'; // Prevent "admin" as base
    
    let username = base;
    let counter = 1;
    
    while (users.find(u => u.username === username) || username === 'admin') {
      username = `${base}_${counter}`;
      counter++;
    }
    
    return username;
  },

  signup: (userData: Omit<User, 'history' | 'username'>): User | null => {
    const users = storageService.getUsers();
    if (users.find(u => u.email === userData.email)) return null;
    
    const username = storageService.generateUsername(userData.fullName);
    const newUser: User = { 
      ...userData, 
      username, 
      history: [],
      isAdmin: false
    };
    
    storageService.saveUsers([...users, newUser]);
    storageService.setSession(newUser);
    return newUser;
  },

  login: (username: string, password?: string): User | null => {
    const users = storageService.getUsers();
    
    // Handle Admin Login with restricted password
    if (username.toLowerCase() === 'admin') {
      if (password !== ADMIN_PASSWORD) return null;
      
      let admin = users.find(u => u.username === 'admin');
      if (!admin) {
        admin = {
          username: 'admin',
          fullName: 'Super Administrator',
          email: 'admin@devquiz.pro',
          mobile: '0000000000',
          designation: 'System Root',
          history: [],
          isAdmin: true
        };
        storageService.saveUsers([...users, admin]);
      }
      storageService.setSession(admin);
      return admin;
    }

    // Normal user login via generated username
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (user && !user.isAdmin) {
      storageService.setSession(user);
      return user;
    }
    return null;
  },

  setSession: (user: User | null) => {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  },

  getSession: (): User | null => {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  },

  saveAttempt: (username: string, attempt: Attempt) => {
    const users = storageService.getUsers();
    const userIndex = users.findIndex(u => u.username === username);
    if (userIndex !== -1) {
      users[userIndex].history.unshift(attempt);
      storageService.saveUsers(users);
      storageService.setSession(users[userIndex]);
    }
  }
};
