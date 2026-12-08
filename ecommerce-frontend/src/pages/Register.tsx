import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/authApi';
import { useAuthStore } from '../features/auth/stores/authStore';
import type { RegisterRequest } from '../types/auth';

const Register = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { setToken, setUser } = useAuthStore();
  
  const [formData, setFormData] = useState<RegisterRequest>({
    name: '',
    email: '',
    password: '',
  });
  
  const [validationError, setValidationError] = useState<string | null>(null);

  const registerMutation = useMutation({
    mutationFn: async (data: RegisterRequest) => {
      // 1. Register
      const { token } = await authApi.register(data);
      
      // 2. Set token in store (and localStorage)
      setToken(token);
      
      // 3. Fetch user details
      const user = await authApi.getMe();
      
      // 4. Set user in store
      setUser(user);
      
      return { token, user };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
      navigate('/');
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValidationError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) return setValidationError('Name is required');
    if (!formData.email.trim()) return setValidationError('Email is required');
    if (formData.password.length < 6) return setValidationError('Password must be at least 6 characters');

    registerMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full glass-card p-8 space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Create Account</h2>
          <p className="mt-2 text-sm text-slate-400">
            Join AstraStore today and start shopping
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {registerMutation.isError && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm p-3 rounded-lg text-center">
              Registration failed. Please try again.
            </div>
          )}
          
          {validationError && (
            <div className="bg-amber-500/10 border border-amber-500/50 text-amber-500 text-sm p-3 rounded-lg text-center">
              {validationError}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-300 block mb-1">Full Name</label>
              <input
                name="name"
                type="text"
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300 block mb-1">Email Address</label>
              <input
                name="email"
                type="email"
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300 block mb-1">Password</label>
              <input
                name="password"
                type="password"
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={registerMutation.isPending}
            className="w-full btn-primary py-3 flex justify-center items-center gap-2"
          >
            {registerMutation.isPending ? (
              <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              'Sign Up'
            )}
          </button>
          
          <div className="text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
