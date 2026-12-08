import React from 'react';
import { useAuthBootstrap } from '../hooks/useAuthBootstrap';

interface AuthInitializerProps {
  children: React.ReactNode;
}

export const AuthInitializer = ({ children }: AuthInitializerProps) => {
  const { isBootstrapComplete } = useAuthBootstrap();

  if (!isBootstrapComplete) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-slate-400 font-medium animate-pulse">Initializing AstraStore...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
