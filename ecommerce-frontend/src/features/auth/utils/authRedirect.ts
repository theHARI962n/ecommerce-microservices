
import type { UserRole } from '../../../types/user';


interface RedirectLocation {
  pathname: string;
  search?: string;
  hash?: string;
}


export const getDefaultRedirect = (
  role: UserRole
): string => {

  return role === 'ADMIN' ? '/admin' : '/';

};


export const getLoginRedirect = (
  role: UserRole,
  from?: RedirectLocation
): string => {

  const defaultRedirect = getDefaultRedirect(role);


  // No original destination
  if (!from) {
    return defaultRedirect;
  }


  const { pathname, search = '', hash = '' } = from;


  // Only allow internal application paths
  if (
    !pathname.startsWith('/') ||
    pathname.startsWith('//') ||
    pathname.includes('\\')
  ) {
    return defaultRedirect;
  }


  // Avoid redirecting back to authentication pages
  if (
    pathname === '/login' ||
    pathname === '/register'
  ) {
    return defaultRedirect;
  }


  // Check whether the destination is an admin route
  const isAdminPath =
    pathname === '/admin' ||
    pathname.startsWith('/admin/');


  // Prevent USER accounts from returning to admin routes
  if (isAdminPath && role !== 'ADMIN') {
    return defaultRedirect;
  }


  // Restore original destination
  return `${pathname}${search}${hash}`;

};
