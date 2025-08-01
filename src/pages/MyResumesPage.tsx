import { useEffect, useState } from "react"
import {
    Box,
    Typography,
    Container,
    Alert,
    Snackbar,
    Zoom,
    AppBar,
    Dialog,
    Toolbar,
    IconButton,
    Grid,
    Fab,
    Tooltip,
} from "@mui/material"
import { Add, } from "@mui/icons-material"
import { getCVs, deleteCV, downloadCV } from "../services/cvService"
import type { ResumeData } from "../types/resume"
import { useAuth } from "../hooks/useAuth"
import { loadStripe } from "@stripe/stripe-js"
import { useNavigate } from "react-router-dom"
import Loading from "../components/Loading"

import CreativeTemplate from "../templates/CreativeTemplate"
import ModernTemplate from "../templates/ModernTemplate"
import ProfessionalTemplate from "../templates/ProfessionalTemplate"
import ResumeCard from "../components/resume-card"

export default function MyResumesPage() {
    const [resumes, setResumes] = useState<ResumeData[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [previewResume, setPreviewResume] = useState<ResumeData | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)
    const navigate = useNavigate()
    const [paidResumeId, setPaidResumeId] = useState<string | null>(null)
    const { user } = useAuth()

    useEffect(() => {
        getCVs(user.id)
            .then((response) => {
                setResumes(response.data)
            })
            .catch(() => setError("Failed to load resumes."))
            .finally(() => setLoading(false))
    }, [user.id])

    const renderTemplate = (resume: ResumeData) => {
        switch (resume.template) {
            case "Modern":
                return <ModernTemplate data={resume} />
            case "Professional":
                return <ProfessionalTemplate data={resume} />
            case "Creative":
                return <CreativeTemplate data={resume} />
            default:
                return <ModernTemplate data={resume} />
        }
    }

    const handleEdit = (resumeId: string) => {
        navigate(`/editor/${resumeId}`)
    }

    const handleDownload = async (resume: ResumeData) => {
        const stripe = await loadStripe(import.meta.env.VITE_APP_STRIPE_API_KEY)
        if (!stripe) {
            setError("Stripe initialization failed.")
            return
        }
        try {
            const { id: sessionId } = await downloadCV(resume._id)
            await stripe.redirectToCheckout({ sessionId })
        } catch (err) {
            console.error(err)
            setError("Failed to start download process.")
        }
    }

    const handleDelete = async (resumeId: string) => {
        try {
            await deleteCV(resumeId)
            setResumes((prev) => prev.filter((r) => r._id !== resumeId))
            setSuccessMessage("Resume deleted successfully!")
        } catch {
            setError("Failed to delete resume.")
        }
    }

    const handlePreview = (resume: ResumeData) => {
        setPreviewResume(resume)
    }

    const handleCreateNew = () => {
        navigate("/editor")
    }
    const handleDownloadPDF = async () => {
        if (!previewResume) return

        if (previewResume._id !== paidResumeId) {
            setError("Please purchase the resume to download.")
            return
        }

        const element = document.getElementById("resume-preview-content")
        if (!element) return

        const html2pdf = (await import("html2pdf.js")).default
        const opt = {
            margin: 0,
            filename: `${previewResume.basicDetails.name.trim()}-resume.pdf`,
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: "pt", format: "a4", orientation: "portrait" },
        }

        html2pdf()
            .set(opt)
            .from(element)
            .save()
            .then(() => {
                setSuccessMessage("🎉 Resume downloaded successfully!")
                setPreviewResume(null)
            })
    }
    useEffect(() => {
        const params = new URLSearchParams(window.location.search)
        const paidResumeId = params.get("paidResumeId")
        if (paidResumeId && resumes.length > 0) {
            const resume = resumes.find((r) => r._id === paidResumeId)
            if (!resume) {
                setError("Resume not found for download.")
                return
            }
            setPreviewResume(resume)
            setPaidResumeId(paidResumeId)
            const cleanUrl = window.location.origin + window.location.pathname
            window.history.replaceState({}, document.title, cleanUrl)
        }
    }, [resumes])

    return (
        <Container maxWidth="xl" sx={{ py: 4, position: "relative" }}>
            {/* Header */}
            <Box sx={{ mb: 4, textAlign: "center" }}>
                <Typography
                    variant="h3"
                    component="h1"
                    gutterBottom
                    sx={{
                        fontWeight: 700,
                        color: "#1976d2",
                        mb: 1,
                    }}
                >
                    My Resumes
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
                    Manage and organize your professional resumes
                </Typography>
            </Box>

            {/* Loading State */}
            {loading && <Loading />}

            {/* Error State */}
            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
                    {error}
                </Alert>
            )}

            {/* Empty State */}
            {!loading && !error && resumes.length === 0 && (
                <Box
                    sx={{
                        textAlign: "center",
                        py: 8,
                        px: 2,
                    }}
                >
                    <Typography variant="h5" color="text.secondary" gutterBottom>
                        No resumes found
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        Create your first resume to get started
                    </Typography>
                </Box>
            )}

            {/* Resume Grid */}
            {!loading && !error && resumes.length > 0 && (
                <Grid container spacing={3}>
                    {resumes.map((resume) => (
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={resume._id}>
                            <ResumeCard
                                resume={resume}
                                onEdit={handleEdit}
                                onDownload={handleDownload}
                                onDelete={handleDelete}
                                onPreview={handlePreview}
                            >
                                <Box
                                    sx={{
                                        height: 300,
                                        overflow: "hidden",
                                        position: "relative",
                                        "&::after": {
                                            content: '""',
                                            position: "absolute",
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            height: 50,
                                            background: "linear-gradient(transparent, rgba(255,255,255,0.9))",
                                            pointerEvents: "none",
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            transform: "scale(0.3)",
                                            transformOrigin: "top left",
                                            width: "333.33%",
                                            height: "333.33%",
                                            pointerEvents: "none",
                                        }}
                                    >
                                        {renderTemplate(resume)}
                                    </Box>
                                </Box>
                            </ResumeCard>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Floating Action Button */}
            <Tooltip title="Create New Resume" placement="left">
                <Fab
                    color="primary"
                    aria-label="create new resume"
                    onClick={handleCreateNew}
                    sx={{
                        position: "fixed",
                        bottom: 24,
                        right: 24,
                        zIndex: 1000,
                    }}
                >
                    <Add />
                </Fab>
            </Tooltip>

            {/* Success Snackbar */}
            <Snackbar
                open={Boolean(successMessage)}
                autoHideDuration={5000}
                onClose={() => setSuccessMessage(null)}
                TransitionComponent={Zoom}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert onClose={() => setSuccessMessage(null)} severity="success" sx={{ width: "100%" }}>
                    {successMessage}
                </Alert>
            </Snackbar>

            {/* Preview Dialog */}
            <Dialog
                fullScreen
                open={Boolean(previewResume)}
                onClose={() => setPreviewResume(null)}
                TransitionComponent={Zoom}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        height: "100%",
                        bgcolor: "#f5f5f5",
                    }}
                >
                    <AppBar position="sticky" sx={{ bgcolor: "primary.main" }}>
                        <Toolbar>
                            <Typography sx={{ flexGrow: 1 }} variant="h6">
                                {previewResume?.resumeName} - Preview
                            </Typography>
                            <IconButton
                                color="inherit"
                                onClick={handleDownloadPDF}
                                sx={{ mr: 1 }}
                                disabled={!previewResume || previewResume._id !== paidResumeId}
                            >
                                <Typography variant="button" sx={{ mr: 1 }}>
                                    Download PDF
                                </Typography>
                                {previewResume?._id === paidResumeId ? "📄" : "🔒"}
                            </IconButton>

                        </Toolbar>
                    </AppBar>

                    <Box
                        sx={{
                            flex: 1,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "flex-start",
                            p: 2,
                            overflow: "auto",
                        }}
                    >
                        <Box
                            id="resume-preview-content"
                            sx={{
                                backgroundColor: "#fff",
                                width: "794px",
                                minHeight: "1123px",
                                boxShadow: 3,
                                borderRadius: 1,
                            }}
                        >
                            {previewResume && renderTemplate(previewResume)}
                        </Box>
                    </Box>
                </Box>
            </Dialog>
        </Container>
    )
}
