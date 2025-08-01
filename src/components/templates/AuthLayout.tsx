import type React from "react"
import { Box, Paper, Typography, Container } from "@mui/material"

interface AuthLayoutProps {
    title: string
    children: React.ReactNode
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ title, children }) => {
    return (
        <Container component="main" maxWidth="sm">
            <Box
                sx={{
                    minHeight: "80vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    py: 4,
                }}
            >
                <Paper
                    elevation={8}
                    sx={{
                        p: 2,
                        borderRadius: 3,
                        background: "linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)",
                        border: "1px solid #e3f2fd",
                    }}
                >
                    <Box sx={{ textAlign: "center", mb: 4 }}>
                        <Typography
                            variant="h4"
                            component="h1"
                            sx={{
                                fontWeight: 700,
                                color: "#1976d2",
                                mb: 1,
                            }}
                        >
                            {title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {title === "Login" ? "Welcome back! Please sign in to continue." : "Create your account to get started."}
                        </Typography>
                    </Box>
                    {children}
                </Paper>
            </Box>
        </Container>
    )
}

export default AuthLayout
