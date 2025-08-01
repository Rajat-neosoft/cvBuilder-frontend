import type React from "react"
import { Box, Card, CardContent, Typography, Grid, alpha } from "@mui/material"
import { Add, Folder, Edit, Visibility } from "@mui/icons-material"
import { useNavigate } from "react-router-dom"

interface QuickActionProps {
    title: string
    description: string
    icon: React.ReactNode
    color: string
    onClick: () => void
}

const QuickActionCard: React.FC<QuickActionProps> = ({ title, description, icon, color, onClick }) => {
    return (
        <Card
            sx={{
                cursor: "pointer",
                transition: "all 0.3s ease",
                border: `1px solid ${alpha(color, 0.2)}`,
                "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: `0 8px 25px ${alpha(color, 0.15)}`,
                    borderColor: color,
                },
            }}
            onClick={onClick}
        >
            <CardContent sx={{ textAlign: "center", p: 3 }}>
                <Box
                    sx={{
                        width: 90,
                        height: 90,
                        borderRadius: "50%",
                        bgcolor: alpha(color, 0.1),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 2,
                        color: color,
                    }}
                >
                    {icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#333" }}>
                    {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {description}
                </Typography>
            </CardContent>
        </Card>
    )
}

const QuickActions: React.FC = () => {
    const navigate = useNavigate()

    const actions = [
        {
            title: "Create Resume",
            description: "Start building a new professional resume",
            icon: <Add sx={{ fontSize: 30 }} />,
            color: "#1976d2",
            onClick: () => navigate("/editor"),
        },
        {
            title: "My Resumes",
            description: "View and manage your existing resumes",
            icon: <Folder sx={{ fontSize: 30 }} />,
            color: "#2e7d32",
            onClick: () => navigate("/my-resumes"),
        },
        {
            title: "Templates",
            description: "Browse and preview available templates",
            icon: <Visibility sx={{ fontSize: 30 }} />,
            color: "#ed6c02",
            onClick: () => {
                document.getElementById("templates-section")?.scrollIntoView({ behavior: "smooth" })
            },
        }
    ]

    return (
        <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: "#333" }}>
                Quick Actions
            </Typography>
            <Grid container spacing={3}>
                {actions.map((action, index) => (
                    <Grid size={{ xs: 12, sm: 12, md: 4 }} key={index}  >
                        <QuickActionCard {...action} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    )
}

export default QuickActions
