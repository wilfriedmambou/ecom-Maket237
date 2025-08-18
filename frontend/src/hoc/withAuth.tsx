// src/hoc/withAuth.tsx
import { type ComponentType } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export interface WithAuthProps {
  user: any;
  logout: () => void;
}

export function withAuth<P extends object>(
  WrappedComponent: ComponentType<P & WithAuthProps>
) {
  function AuthenticatedComponent(props: P) {
    const { user, isAuthenticated, logout } = useAuth();

    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }

    return (
      <WrappedComponent
        {...props}
        user={user}
        logout={logout}
      />
    );
  }

  AuthenticatedComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name})`;
  
  return AuthenticatedComponent;
}