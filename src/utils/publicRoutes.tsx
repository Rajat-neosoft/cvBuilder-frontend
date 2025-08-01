import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import type { JSX } from 'react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Loading from '../components/Loading';

export const PublicRoute = ({ children }: { children: JSX.Element }) => {
    const { user, loading } = useAuth();
    const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;


    if (loading) return <Loading />;

    return user ? <Navigate to="/dashboard" replace /> : <GoogleOAuthProvider clientId={googleClientId}>{children}</GoogleOAuthProvider>;
};
