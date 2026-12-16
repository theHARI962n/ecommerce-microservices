
import { create } from 'zustand';
import type { User } from '../../../types/user';

interface AuthState {

  // State
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;

  // Actions
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void;

  setSession: (token: string, user: User) => void;

  logout: () => void;
}


export const useAuthStore = create<AuthState>((set) => ({

  // Initial state
  token: localStorage.getItem('token'),

  user: null,

  isAuthenticated: false,


  // Store token without assuming authentication
  setToken: (token) => {

    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }

    set({
      token,
      user: null,
      isAuthenticated: false,
    });

  },


  // Update verified user
  setUser: (user) => {

    set((state) => ({
      user,
      isAuthenticated: !!state.token && !!user,
    }));

  },


  // Establish a complete authenticated session
  setSession: (token, user) => {
    
    // token in localStorage
    localStorage.setItem('token', token);
    
    // token in zustand
    set({
      token,
      user,
      isAuthenticated: true,
    });

  },


  // Clear the session
  logout: () => {

    localStorage.removeItem('token');

    set({
      token: null,
      user: null,
      isAuthenticated: false,
    });

  },

}));



// import { create } from 'zustand';
// import type { User } from '../../../types/user';

// interface AuthState {
//   token: string | null;
//   user: User | null;
//   isAuthenticated: boolean;
//   setToken: (token: string | null) => void;
//   setUser: (user: User | null) => void;
//   logout: () => void;
// }

// export const useAuthStore = create<AuthState>((set) => ({
//   token: localStorage.getItem('token'),
//   user: null,
//   isAuthenticated: !!localStorage.getItem('token'),

//   setToken: (token) => {
//     //storing token in localStorage for persistence across sessions
//     if (token) {
//       localStorage.setItem('token', token);
//     } else {
//       localStorage.removeItem('token');
//     }
//     // updating zustand store 
//     set({ token, isAuthenticated: !!token });
//   },

//   setUser: (user) => {
//     set({ user, isAuthenticated: !!user });
//   },

//   logout: () => {
//     localStorage.removeItem('token');
//     set({ token: null, user: null, isAuthenticated: false });
//   },
// }));
