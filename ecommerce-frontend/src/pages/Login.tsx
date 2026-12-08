import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/authApi';
import { useAuthStore } from '../features/auth/stores/authStore';
import type { LoginRequest } from '../types/auth';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const { setToken, setUser } = useAuthStore();
  
  const [formData, setFormData] = useState<LoginRequest>({
    email: '',
    password: '',
  });

  // Get the redirect path from location state, or default to home page
  const from = location.state?.from?.pathname || '/';

  const loginMutation = useMutation({
    mutationFn: async (data: LoginRequest) => {
      // 1. Authenticate
      const { token } = await authApi.login(data);
      
      // 2. Set token in store
      setToken(token);
      
      // 3. Fetch current user profile
      const user = await authApi.getMe();
      
      // 4. Update user state
      setUser(user);
      
      return { token, user };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
      navigate(from, { replace: true });
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full glass-card p-8 space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Welcome Back</h2>
          <p className="mt-2 text-sm text-slate-400">
            Sign in to access your AstraStore account
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {loginMutation.isError && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm p-3 rounded-lg text-center">
              Invalid email or password. Please try again.
            </div>
          )}

          <div className="space-y-4">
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
              <div className="flex justify-between mb-1">
                <label className="text-sm font-medium text-slate-300">Password</label>
                {/* <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a> */}
              </div>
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
            disabled={loginMutation.isPending}
            className="w-full btn-primary py-3 flex justify-center items-center gap-2"
          >
            {loginMutation.isPending ? (
              <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              'Sign In'
            )}
          </button>
          
          <div className="text-center text-sm text-slate-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-medium hover:underline">
              Sign Up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
