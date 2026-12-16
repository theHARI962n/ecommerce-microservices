import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { authApi } from '../../../api/authApi';

import { useAuthStore } from '../stores/authStore';

import type { LoginRequest } from '../../../types/auth';


export const useLogin = () => {

  const queryClient = useQueryClient();

  const setSession = useAuthStore(
    (state) => state.setSession
  );


  return useMutation({

    mutationFn: async (credentials: LoginRequest) => {

      // 1. Authenticate credentials
      const { token } = await authApi.login(credentials);


      // 2. Fetch the verified user profile
      const user = await authApi.getMe(token);


      // 3. Return the complete session
      return { token, user };

    },


    onSuccess: async ({ token, user }) => {

      // Cancel existing queries before changing sessions
      await queryClient.cancelQueries();


      // Remove cached data from the previous session
      queryClient.removeQueries();


      // Cache the verified user profile
      queryClient.setQueryData(
        ['auth', 'me'],
        user
      );


      // Establish authenticated session
      setSession(token, user);

    },


    retry: false,

  });

};
