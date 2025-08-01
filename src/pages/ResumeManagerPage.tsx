import { useEffect, useState } from "react"
import { Box, Grid, Snackbar, Alert, CircularProgress, Backdrop } from "@mui/material"
import type { ResumeData } from "../types/resume"
import { useNavigate, useParams } from "react-router-dom"
import ResumeForm from "../components/organisms/ResumeForm"
import ResumePreview from "../components/organisms/ResumePreview"
import { createCV, getCVById } from "../services/cvService"
import { initialResumeData } from "../utils/data"
import { useAuth } from "../hooks/useAuth"
export default function ResumeBuilderPage() {
    const params = useParams<{ id: string }>()
    const resumeId = params.id
    const { user } = useAuth()
    const [resumeData, setResumeData] = useState<ResumeData | null>(null)
    const [initialData, setInitialData] = useState<Partial<ResumeData> | undefined>()

    const [liveResumeData, setLiveResumeData] = useState<ResumeData | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const navigate = useNavigate()
    const [notification, setNotification] = useState<{

        open: boolean
        message: string
        severity: "success" | "error"
    }>({
        open: false,
        message: "",
        severity: "success",
    })

    useEffect(() => {
        const loadResume = async () => {
            if (resumeId) {
                setIsLoading(true)
                try {
                    const result = await getCVById(resumeId)
                    if (result.success && result.data) {
                        setInitialData(result.data)
                        setResumeData(result.data)
                        setLiveResumeData(result.data)
                    } else {
                        setNotification({
                            open: true,
                            message: result.error || "Failed to load resume",
                            severity: "error",
                        })
                    }
                } catch (error) {
                    setNotification({
                        open: true,
                        message: "Failed to load resume",
                        severity: "error",
                    })
                    console.log(error)
                } finally {
                    setIsLoading(false)
                }
            }
        }

        loadResume()
    }, [resumeId])

    const handleSave = async (data: ResumeData) => {
        setIsSaving(true)
        console.log("called")
        try {
            const dataToSave = {
                ...data,
                userId: user.id,
            }
            const result = await createCV(dataToSave)

            if (result.success) {
                setNotification({
                    open: true,
                    message: "Resume saved successfully!",
                    severity: "success",
                })
                setResumeData(dataToSave)
                setLiveResumeData(dataToSave)
                navigate('/my-resumes')
            } else {
                setNotification({
                    open: true,
                    message: result.error || "Failed to save resume",
                    severity: "error",
                })
            }
        } catch (error) {
            setNotification({
                open: true,
                message: "Failed to save resume",
                severity: "error",
            })
            console.log(error)
        } finally {
            setIsSaving(false)
        }
    }

    const handleFormChange = (data: ResumeData) => {
        setLiveResumeData(data)
    }

    const handleCloseNotification = () => {
        setNotification({ ...notification, open: false })
    }

    if (isLoading) {
        return (
            <Backdrop open={true} sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}>
                <CircularProgress color="inherit" />
            </Backdrop>
        )
    }

    return (
        <Box sx={{ height: "100vh", overflow: "hidden" }}>
            <Grid container sx={{ height: "100%" }}>
                {/* Form Section - 40% */}
                <Grid size={{ xs: 12, md: 5 }} sx={{ borderRight: "1px solid #e0e0e0" }}>
                    <ResumeForm
                        initialData={initialData}
                        onSave={handleSave}
                        isLoading={isSaving}
                        onChange={handleFormChange}
                    />
                </Grid>

                {/* Preview Section - 60% */}
                <Grid size={{ xs: 12, md: 7 }}>
                    <ResumePreview data={liveResumeData || resumeData || initialResumeData} />
                </Grid>
            </Grid>

            {/* Notification Snackbar */}
            <Snackbar
                open={notification.open}
                autoHideDuration={6000}
                onClose={handleCloseNotification}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <Alert onClose={handleCloseNotification} severity={notification.severity} sx={{ width: "100%" }}>
                    {notification.message}
                </Alert>
            </Snackbar>
        </Box>
    )
}
