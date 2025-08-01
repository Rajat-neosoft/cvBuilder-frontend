import { useState } from "react"
import {
    Box,
    Typography,
    Container,
    Grid,
    Paper,
    Dialog,
    DialogContent,
    IconButton,
    Fab,
    Tooltip,
    AppBar,
    Toolbar,
    alpha,
} from "@mui/material"
import { Close, Add } from "@mui/icons-material"
import { useNavigate } from "react-router-dom"

import ModernTemplate from "../templates/ModernTemplate"
import ProfessionalTemplate from "../templates/ProfessionalTemplate"
import CreativeTemplate from "../templates/CreativeTemplate"
import { initialResumeData } from "../utils/data"
import QuickActions from "../components/QuickAction"
import DashBoardCard from "../components/DashboardCard"



export default function Dashboard() {
    const [selectedTemplate, setSelectedTemplate] = useState(0)
    const [previewOpen, setPreviewOpen] = useState(false)
    const [previewTemplate, setPreviewTemplate] = useState<number | null>(null)
    const navigate = useNavigate()

    const templates = [
        {
            name: "Modern",
            description: "Clean and contemporary design perfect for tech professionals and creative roles.",
            color: "#1976d2",
            component: <ModernTemplate data={initialResumeData} />,
        },
        {
            name: "Professional",
            description: "Traditional and elegant layout ideal for corporate and business positions.",
            color: "#2e7d32",
            component: <ProfessionalTemplate data={initialResumeData} />,
        },
        {
            name: "Creative",
            description: "Bold and colorful design that stands out for creative and design roles.",
            color: "#ed6c02",
            component: <CreativeTemplate data={initialResumeData} />,
        },
    ]

    const handlePreview = (index: number) => {
        setPreviewTemplate(index)
        setPreviewOpen(true)
    }

    const handleUseTemplate = (index: number) => {
        navigate(`/editor?template=${templates[index].name.toLowerCase()}`)
    }

    const renderTemplate = (index: number) => {
        return templates[index]?.component || templates[0].component
    }

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "#f8f9fa" }}>
            <Box
                sx={{
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    py: 8,
                    position: "relative",
                    overflow: "hidden",
                    "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: "url('/pattern.svg') repeat",
                        opacity: 0.1,
                    },
                }}
            >
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                        <Typography
                            variant="h2"
                            sx={{
                                fontWeight: 700,
                                mb: 2,
                                fontSize: { xs: "2.5rem", md: "3.5rem" },
                                textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                            }}
                        >
                            Welcome to Resume Builder
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{
                                mb: 4,
                                opacity: 0.9,
                                fontSize: { xs: "1.2rem", md: "1.5rem" },
                                maxWidth: 600,
                                mx: "auto",
                            }}
                        >
                            Create professional resumes that get you hired. Choose from our premium templates and build your perfect
                            resume in minutes.
                        </Typography>
                    </Box>
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ py: 6 }}>

                <QuickActions />

                <Box id="templates-section" sx={{ mb: 6 }}>
                    <Box sx={{ textAlign: "center", mb: 4 }}>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 700,
                                mb: 2,
                                color: "#333",
                            }}
                        >
                            Choose Your Template
                        </Typography>
                        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: "auto" }}>
                            Select from our professionally designed templates. Each template is optimized for different industries and
                            career levels.
                        </Typography>
                    </Box>

                    <Grid container spacing={4}>
                        {templates.map((template, index) => (
                            <Grid size={{ xs: 12, md: 4 }} key={template.name}>
                                <DashBoardCard
                                    name={template.name}
                                    description={template.description}
                                    color={template.color}
                                    isSelected={selectedTemplate === index}
                                    preview={template.component}
                                    onSelect={() => setSelectedTemplate(index)}
                                    onPreview={() => handlePreview(index)}
                                    onUse={() => handleUseTemplate(index)}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* Selected Template Preview */}
                <Box sx={{ mb: 6 }}>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 700,
                            mb: 4,
                            textAlign: "center",
                            color: "#333",
                        }}
                    >
                        Preview: {templates[selectedTemplate].name} Template
                    </Typography>

                    <Paper
                        elevation={8}
                        sx={{
                            maxWidth: "210mm",
                            mx: "auto",
                            borderRadius: 3,
                            overflow: "hidden",
                            border: `3px solid ${templates[selectedTemplate].color}`,
                            boxShadow: `0 12px 40px ${alpha(templates[selectedTemplate].color, 0.2)}`,
                        }}
                    >
                        {renderTemplate(selectedTemplate)}
                    </Paper>
                </Box>
            </Container>

            {/* Floating Action Button */}
            <Tooltip title="Create New Resume" placement="left">
                <Fab
                    color="primary"
                    aria-label="create resume"
                    onClick={() => navigate("/editor")}
                    sx={{
                        position: "fixed",
                        bottom: 24,
                        right: 24,
                        zIndex: 1000,
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        "&:hover": {
                            background: "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
                        },
                    }}
                >
                    <Add />
                </Fab>
            </Tooltip>

            {/* Preview Dialog */}
            <Dialog
                fullScreen
                open={previewOpen}
                onClose={() => setPreviewOpen(false)}
                sx={{
                    "& .MuiDialog-paper": {
                        bgcolor: "#f5f5f5",
                    },
                }}
            >
                <AppBar position="sticky" sx={{ bgcolor: "primary.main" }}>
                    <Toolbar>
                        <Typography sx={{ flexGrow: 1 }} variant="h6">
                            {previewTemplate !== null ? `${templates[previewTemplate].name} Template Preview` : "Template Preview"}
                        </Typography>
                        <IconButton color="inherit" onClick={() => setPreviewOpen(false)} edge="end">
                            <Close />
                        </IconButton>
                    </Toolbar>
                </AppBar>

                <DialogContent
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "flex-start",
                        p: 4,
                        minHeight: "calc(100vh - 64px)",
                    }}
                >
                    <Paper
                        elevation={8}
                        sx={{
                            maxWidth: "210mm",
                            borderRadius: 2,
                            overflow: "hidden",
                            boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
                        }}
                    >
                        {previewTemplate !== null && renderTemplate(previewTemplate)}
                    </Paper>
                </DialogContent>
            </Dialog>
        </Box>
    )
}
