import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import type { JSX } from 'react';
import CvTemplate from '../components/templates/CvLayout';
import Loading from '../components/Loading';

export const PrivateRoute = ({ children }: { children: JSX.Element }) => {
    const { user, loading } = useAuth();

    if (loading) return <Loading />;

    return user ? <CvTemplate>{children}</CvTemplate> : <Navigate to="/" replace />;
};
