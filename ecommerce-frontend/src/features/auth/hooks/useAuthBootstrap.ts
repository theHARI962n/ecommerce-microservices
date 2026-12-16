
import {
  useEffect,
  useRef,
  useState,
} from 'react';

import { useQueryClient } from '@tanstack/react-query';

import axios from 'axios';

import { useAuthStore } from '../stores/authStore';
import { getMe } from '../../../api/authApi';


type BootstrapStatus =
  | 'checking'
  | 'complete'
  | 'error';


export const useAuthBootstrap = () => {

  const queryClient = useQueryClient();


  // Capture the token that existed at application startup
  const initialToken = useRef(
    useAuthStore.getState().token
  );


  const [status, setStatus] = useState<BootstrapStatus>(
    initialToken.current ? 'checking' : 'complete'
  );


  // Used to trigger another verification attempt
  const [attempt, setAttempt] = useState(0);


  useEffect(() => {

    const token = initialToken.current;

    if (!token) {
      return;
    }

    let cancelled = false;


    const bootstrap = async () => {

      setStatus('checking');

      try {

        // Verify the startup token
        const user = await queryClient.fetchQuery({

          queryKey: ['auth', 'bootstrap'],

          queryFn: () => getMe(token),

          staleTime: 0,

          gcTime: 0,

          retry: false,

        });


        // Ignore results from an outdated effect
        if (cancelled) return;


        // Ensure the session hasn't changed
        if (useAuthStore.getState().token !== token) {

          setStatus('complete');

          return;
        }


        // Store verified profile
        queryClient.setQueryData(
          ['auth', 'me'],
          user
        );


        // Restore complete session
        useAuthStore.getState().setSession(token, user);


        // Allow the application to render
        setStatus('complete');

      } catch (error) {

        if (cancelled) return;


        // Invalid authentication
        if (
          axios.isAxiosError(error) &&
          error.response?.status === 401
        ) {

          if (useAuthStore.getState().token === token) {
            useAuthStore.getState().logout();
          }

          queryClient.removeQueries({
            queryKey: ['auth', 'me'],
          });

          setStatus('complete');

          return;
        }


        // Session may already have changed
        if (useAuthStore.getState().token !== token) {

          setStatus('complete');

          return;
        }


        // Network or server error
        setStatus('error');

      }

    };


    void bootstrap();


    return () => {
      cancelled = true;
    };

  }, [queryClient, attempt]);


  const retryBootstrap = () => {

    setStatus('checking');

    setAttempt((previous) => previous + 1);

  };


  const continueAsGuest = () => {

    initialToken.current = null;

    useAuthStore.getState().logout();

    queryClient.removeQueries({
      queryKey: ['auth'],
    });

    setStatus('complete');

  };


  return {

    isLoading: status === 'checking',

    isBootstrapComplete: status === 'complete',

    isError: status === 'error',

    retryBootstrap,

    continueAsGuest,

  };

};


// import { useEffect } from 'react';
// import { useQuery } from '@tanstack/react-query';
// import { useAuthStore } from '../stores/authStore';
// import { getMe } from '../../../api/authApi';

// export const useAuthBootstrap = () => {
//   const { token, setUser, logout } = useAuthStore();

//   const { data: user, isError, isLoading, isSuccess } = useQuery({
//     queryKey: ['auth', 'me'],
//     // queryFn: getMe,
//     queryFn: () => getMe(),
//     enabled: !!token,
//     retry: false,
//     staleTime: Infinity, // User info doesn't change often , we have to clear cache 
//   });

//   useEffect(() => {
//     if (isSuccess && user) {
//       setUser(user);
//     }
//   }, [isSuccess, user, setUser]);

//   useEffect(() => {
//     if (isError) {
//       logout();
//     }
//   }, [isError, logout]);

//   return { isLoading: !!token && isLoading, isBootstrapComplete: !isLoading || !token };
// };
