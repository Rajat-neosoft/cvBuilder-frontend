import { useAuth } from '../../hooks/useAuth';
import { Footer } from './Footer';
import Navbar from './NavBar';
import { Box } from '@mui/material';

export default function CvTemplate({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();

    const navbarHeight = 64;

    return (
        <>
            <Navbar user={{ name: user?.username, avatarUrl: "https://i.pravatar.cc/150?img=3" }} />

            <Box sx={{ pt: `${navbarHeight}px`, minHeight: '100vh' }}>
                {children}
            </Box>

            <Footer />
        </>
    );
}
