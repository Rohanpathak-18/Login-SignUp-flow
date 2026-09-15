import {create} from 'zustand';
import api from '../services/api';

const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  error: null,

signup : async (userData) => {
  try{
    const response = await api.post('/auth/signup', userData);

    const { user, token } = response.data;

    localStorage.setItem('token', token);

    set({ user, token, loading: false });

    return{
      success: true,
    };

  }catch (error) {
    console.error("Signup error:", error);
    set({ error: error.response.data.message });
  }
}

}));