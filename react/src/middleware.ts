import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { authService } from './lib/auth/authService';
import { ROUTES, PUBLIC_ROUTES } from './config/routes';

// Middleware pour protéger les routes
export const useRouteProtection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const isAuthenticated = authService.isAuthenticated();
    const isPublicRoute = PUBLIC_ROUTES.includes(location.pathname as any);

    // Si l'utilisateur n'est pas authentifié et tente d'accéder à une route protégée
    if (!isAuthenticated && !isPublicRoute) {
      navigate(ROUTES.LOGIN, { replace: true });
    }

    // Si l'utilisateur est authentifié et tente d'accéder aux pages login/register
    if (isAuthenticated && (location.pathname === ROUTES.LOGIN || location.pathname === ROUTES.REGISTER)) {
      navigate(ROUTES.DASHBOARD, { replace: true });
    }
  }, [location.pathname, navigate]);
};

// Hook pour vérifier les permissions
export const usePermissions = () => {
  const isAuthenticated = authService.isAuthenticated();
  const user = authService.getUser();

  const hasPermission = (requiredRole?: string) => {
    if (!isAuthenticated) return false;
    if (!requiredRole) return true;
    
    // Vérifier le rôle si nécessaire
    // return user?.role === requiredRole;
    return true;
  };

  return { hasPermission, isAuthenticated, user };
};

// Helper pour rediriger selon l'authentification
export const redirectByAuth = (isAuthenticated: boolean): string => {
  return isAuthenticated ? ROUTES.DASHBOARD : ROUTES.LOGIN;
};

// Vérifier si une route est publique
export const isPublicRoute = (pathname: string): boolean => {
  return PUBLIC_ROUTES.includes(pathname as any);
};

// Vérifier si une route est protégée
export const isProtectedRoute = (pathname: string): boolean => {
  return pathname.startsWith('/dashboard');
};