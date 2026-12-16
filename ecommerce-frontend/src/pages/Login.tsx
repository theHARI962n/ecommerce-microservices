
import { useState } from 'react';
import type { ChangeEvent, SubmitEvent } from 'react';

import {
  useNavigate,
  Link,
  useLocation,
} from 'react-router-dom';

// import {
//   useMutation,
//   useQueryClient,
// } from '@tanstack/react-query';

import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  CircleAlert,
} from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

import {
  Alert,
  AlertTitle,
  AlertDescription,
} from '@/components/ui/alert';

// import { authApi } from '../api/authApi';
// import { useAuthStore } from '../features/auth/stores/authStore';
import {
  useLogin,
  getLoginRedirect,
  getLoginErrorMessage,
} from '@/features/auth';

import { toast } from 'sonner';

import type { LoginRequest } from '../types/auth';


const Login = () => {

  const navigate = useNavigate();
  const location = useLocation();

  // our custom hool uselogin handles these for us
  // const queryClient = useQueryClient();
  // const { setToken, setUser } = useAuthStore();


  // Form state
  const [formData, setFormData] = useState<LoginRequest>({
    email: '',
    password: '',
  });


  // Password visibility
  const [showPassword, setShowPassword] = useState(false);


  // Redirect destination
  const from = location.state?.from;


  // Login mutation
  const loginMutation = useLogin();


  // Input change handler
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {

    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

    if (loginMutation.isError) {
      loginMutation.reset();
    }
  };


  // Form submission
  
const handleSubmit = (
  e: SubmitEvent<HTMLFormElement>
) => {

  e.preventDefault();

  if (loginMutation.isPending) return;


  loginMutation.mutate(

    {
      email: formData.email.trim(),
      password: formData.password,
    },

    {

      onSuccess: ({ user }) => {

        // Determine the correct destination
        const redirectTo = getLoginRedirect(
          user.role,
          from
        );


        // Display success notification
        toast.success('Signed in successfully', {
          description: `Welcome back, ${user.name}!`,
        });


        // Navigate to the appropriate page
        navigate(redirectTo, {
          replace: true,
        });

      },

    }

  );

};



  return (
    <div className="space-y-8">

      {/* Heading */}
      <div className="space-y-3">

        <p className="text-xs font-medium uppercase
                      tracking-[0.18em] text-muted-foreground">
          Your account
        </p>

        <h1 className="text-3xl font-semibold tracking-tight
                       sm:text-4xl">
          Welcome back.
        </h1>

        <p className="text-sm leading-relaxed
                      text-muted-foreground">
          Sign in to continue your shopping experience.
        </p>

      </div>


      {/* Login form */}
      <form
        className="space-y-5"
        onSubmit={handleSubmit}
        aria-busy={loginMutation.isPending}
      >

        {/* Error message */}
        {loginMutation.isError && (
          <Alert
            variant="destructive"
            className="bg-destructive-soft"
          >
            <CircleAlert className="size-4" />

            <AlertTitle>Unable to sign in</AlertTitle>

            <AlertDescription>
              {getLoginErrorMessage(loginMutation.error)}
            </AlertDescription>

          </Alert>
        )}


        {/* Email field */}
        <div className="space-y-2">

          <Label htmlFor="email">
            Email address
          </Label>

          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            disabled={loginMutation.isPending}
            value={formData.email}
            onChange={handleChange}
            className="h-12 bg-card px-4"
          />

        </div>


        {/* Password field */}
        <div className="space-y-2">

          <Label htmlFor="password">
            Password
          </Label>

          <div className="relative">

            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              disabled={loginMutation.isPending}
              value={formData.password}
              onChange={handleChange}
              className="h-12 bg-card px-4 pr-12"
            />

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2
                         -translate-y-1/2
                         text-muted-foreground"

              onClick={() =>
                setShowPassword((previous) => !previous)
              }

              aria-label={
                showPassword
                  ? 'Hide password'
                  : 'Show password'
              }
            >

              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}

            </Button>

          </div>

        </div>


        {/* Submit button */}
        <Button
          type="submit"
          size="lg"
          disabled={loginMutation.isPending}
          className="h-12 w-full gap-2 text-sm font-medium"
        >

          {loginMutation.isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <ArrowRight className="size-4" />
            </>
          )}

        </Button>

      </form>


      <Separator />


      {/* Registration link */}
      <p className="text-center text-sm
                    text-muted-foreground">

        New to AstraStore?{' '}

        <Link
          to="/register"
          className="font-semibold text-foreground
                     underline-offset-4 hover:underline"
        >
          Create an account
        </Link>

      </p>

    </div>
  );
};

export default Login;



// import React, { useState } from 'react';
// import { useNavigate, Link, useLocation } from 'react-router-dom';
// import { useMutation, useQueryClient } from '@tanstack/react-query';
// import { authApi } from '../api/authApi';
// import { useAuthStore } from '../features/auth/stores/authStore';
// import type { LoginRequest } from '../types/auth';

// const Login = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const queryClient = useQueryClient();
//   const { setToken, setUser } = useAuthStore();
  
//   const [formData, setFormData] = useState<LoginRequest>({
//     email: '',
//     password: '',
//   });

//   // Get the redirect path from location state, or default to home page
//   const from = location.state?.from?.pathname || '/';

//   const loginMutation = useMutation({
//     mutationFn: async (data: LoginRequest) => {
//       // 1. Authenticate
//       const { token } = await authApi.login(data);
      
//       // 2. Set token in store
//       setToken(token);
      
//       // 3. Fetch current user profile
//       const user = await authApi.getMe();
      
//       // 4. Update user state
//       setUser(user);
      
//       return { token, user };
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
//       navigate(from, { replace: true });
//     },
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     loginMutation.mutate(formData);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
//       <div className="max-w-md w-full glass-card p-8 space-y-8">
//         <div className="text-center">
//           <h2 className="text-3xl font-extrabold text-white">Welcome Back</h2>
//           <p className="mt-2 text-sm text-slate-400">
//             Sign in to access your AstraStore account
//           </p>
//         </div>
        
//         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//           {loginMutation.isError && (
//             <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm p-3 rounded-lg text-center">
//               Invalid email or password. Please try again.
//             </div>
//           )}

//           <div className="space-y-4">
//             <div>
//               <label className="text-sm font-medium text-slate-300 block mb-1">Email Address</label>
//               <input
//                 name="email"
//                 type="email"
//                 required
//                 className="w-full bg-slate-900 border border-slate-800 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
//                 placeholder="john@example.com"
//                 value={formData.email}
//                 onChange={handleChange}
//               />
//             </div>
//             <div>
//               <div className="flex justify-between mb-1">
//                 <label className="text-sm font-medium text-slate-300">Password</label>
//                 {/* <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a> */}
//               </div>
//               <input
//                 name="password"
//                 type="password"
//                 required
//                 className="w-full bg-slate-900 border border-slate-800 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
//                 placeholder="••••••••"
//                 value={formData.password}
//                 onChange={handleChange}
//               />
//             </div>
//           </div>

//           <button
//             type="submit"
//             disabled={loginMutation.isPending}
//             className="w-full btn-primary py-3 flex justify-center items-center gap-2"
//           >
//             {loginMutation.isPending ? (
//               <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//             ) : (
//               'Sign In'
//             )}
//           </button>
          
//           <div className="text-center text-sm text-slate-400">
//             Don't have an account?{' '}
//             <Link to="/register" className="text-primary font-medium hover:underline">
//               Sign Up
//             </Link>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
