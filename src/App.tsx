import { Routes, Route, } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import MyResumesPage from './pages/MyResumesPage';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { AuthProvider } from './contexts/AuthContext';
import { PrivateRoute } from './utils/protectedRoutes';
import { PublicRoute } from './utils/publicRoutes';
import ResumeManagerPage from './pages/ResumeManagerPage';

const theme = createTheme({
    palette: {
        primary: {
            main: '#1f1fbeff',
        },
        secondary: {
            main: '#04b962ff',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
})

function App() {

    return (
        <ErrorBoundary>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <AuthProvider>
                    <Routes>
                        <Route path="/" element={<PublicRoute><LoginPage /></PublicRoute>} />
                        <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
                        <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
                        <Route path="/editor/:id?" element={<PrivateRoute><ResumeManagerPage /></PrivateRoute>} />
                        <Route path="/my-resumes" element={<PrivateRoute><MyResumesPage /></PrivateRoute>} />
                        <Route path="*" element={<PublicRoute><LoginPage /></PublicRoute>} />
                    </Routes>
                </AuthProvider>
            </ThemeProvider>
        </ErrorBoundary>
    );
}

export default App;
