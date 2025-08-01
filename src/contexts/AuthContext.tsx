
import { useNavigate } from 'react-router-dom';
import { createContext, useEffect, useState } from 'react';
import { getUser } from '../services/authService';

interface User {
    id: string;
    name: string;
    email: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    setUser: (user: User | null) => void;
    logout: () => void;

}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);



export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    async function fetchUserData() {
        setLoading(true);
        try {
            const res = await getUser();
            if (res && res.success) {
                setUser(res.user);
            }

        } catch (error) {
            console.error('Failed to fetch user data:', error);
            setUser(null);
            navigate('/');
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        const authToken = getAuthToken();
        if (authToken) {
            fetchUserData();
        } else {
            setLoading(false);
        }
    }, []);
    function logout() {
        document.cookie = 'authToken=; Max-Age=0; path=/';
        setUser(null);
        navigate('/');
    }
    return (
        <AuthContext.Provider value={{ user, loading, setUser, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

function getAuthToken() {
    const match = document.cookie.match(/authToken=([^;]+)/);
    return match ? match[1] : null;
}
