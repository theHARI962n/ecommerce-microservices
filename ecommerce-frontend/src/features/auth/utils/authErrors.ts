
import axios from 'axios';


export const getLoginErrorMessage = (
  error: unknown
): string => {

  // Check whether the error belongs to Axios
  if (!axios.isAxiosError(error)) {

    return 'Something went wrong. Please try again.';

  }


  // Request timeout
  if (
    error.code === 'ECONNABORTED' ||
    error.code === 'ETIMEDOUT'
  ) {

    return 'The request timed out. Please try again.';

  }


  // No accessible HTTP response
  if (!error.response) {

    return 'Unable to connect to AstraStore. Check your connection and try again.';

  }


  const status = error.response.status;


  switch (status) {

    case 400:
      return 'Unable to sign in. Please check the information you entered.';


    case 401:

      if (error.config?.url === '/api/users/me') {
        return 'We could not verify your session. Please try signing in again.';
      }

      return 'Incorrect email or password. Please try again.';


    case 403:
      return 'Access denied. Please contact support if the problem continues.';


    case 429:
      return 'Too many attempts. Please wait before trying again.';


    case 500:
    case 502:
    case 503:
    case 504:
      return 'Our service is temporarily unavailable. Please try again later.';


    default:
      return 'Unable to sign in. Please try again.';

  }

};
