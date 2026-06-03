import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import axios from 'axios';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null);
  const token = ref(localStorage.getItem('token') || null);
  const isLoading = ref(false);
  const error = ref(null);

  const isAuthenticated = computed(() => !!token.value);

  // Configurar axios con el token
  const apiClient = axios.create({
    baseURL: 'http://localhost:3000/api', // Cambiar por tu backend real
    headers: {
      'Content-Type': 'application/json'
    }
  });

  // Interceptor para agregar token automáticamente
  apiClient.interceptors.request.use(
    (config) => {
      if (token.value) {
        config.headers.Authorization = `Bearer ${token.value}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  async function login(credentials) {
    isLoading.value = true;
    error.value = null;
    
    try {
      // Simulación de login - reemplazar con llamada real al backend
      // const response = await apiClient.post('/auth/login', credentials);
      
      // Demo: credenciales hardcoded para testing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (credentials.email === 'admin@escuela.com' && credentials.password === 'admin123') {
        const mockUser = {
          id: 1,
          email: credentials.email,
          name: 'Administrador',
          role: 'admin'
        };
        
        const mockToken = 'mock-jwt-token-' + Date.now();
        
        user.value = mockUser;
        token.value = mockToken;
        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockUser));
        
        return { success: true };
      } else {
        throw new Error('Credenciales inválidas');
      }
    } catch (err) {
      error.value = err.message || 'Error al iniciar sesión';
      return { success: false, error: error.value };
    } finally {
      isLoading.value = false;
    }
  }

  async function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // Inicializar usuario desde localStorage si existe token
  function initAuth() {
    if (token.value) {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        user.value = JSON.parse(storedUser);
      }
    }
  }

  return {
    user,
    token,
    isLoading,
    error,
    isAuthenticated,
    apiClient,
    login,
    logout,
    initAuth
  };
});
