import type React from "react"
import { Paper, Typography, Box, Chip } from "@mui/material"
import type { ResumeData } from "../types/resume"
import ResumeCardMenu from "./ResumeCardMenu"

interface ResumeCardProps {
    resume: ResumeData
    children: React.ReactNode
    onEdit: (resumeId: string) => void
    onDownload: (resume: ResumeData) => void
    onDelete: (resumeId: string) => void
    onPreview: (resume: ResumeData) => void
    onClick?: () => void
}

const ResumeCard: React.FC<ResumeCardProps> = ({
    resume,
    children,
    onEdit,
    onDownload,
    onDelete,
    onPreview,
    onClick,
}) => {
    const getTemplateColor = (template: string) => {
        switch (template) {
            case "Modern":
                return "#1976d2"
            case "Professional":
                return "#2e7d32"
            case "Creative":
                return "#ed6c02"
            default:
                return "#757575"
        }
    }

    return (
        <Paper
            elevation={3}
            sx={{
                position: "relative",
                cursor: onClick ? "pointer" : "default",
                transition: "all 0.3s ease",
                "&:hover": {
                    elevation: 6,
                    transform: "translateY(-2px)",
                },
                overflow: "hidden",
            }}
            onClick={onClick}
        >
            <Box
                sx={{
                    p: 2,
                    borderBottom: "1px solid #e0e0e0",
                    bgcolor: "#fafafa",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Box sx={{ flex: 1, mr: 2 }}>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 600,
                            fontSize: "1.1rem",
                            color: "#333",
                            mb: 0.5,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                        }}
                    >
                        {resume.resumeName}
                    </Typography>
                    <Chip
                        label={resume.template}
                        size="small"
                        sx={{
                            bgcolor: getTemplateColor(resume.template),
                            color: "white",
                            fontWeight: 500,
                            fontSize: "0.75rem",
                        }}
                    />
                </Box>
            </Box>

            <ResumeCardMenu
                resume={resume}
                onEdit={onEdit}
                onDownload={onDownload}
                onDelete={onDelete}
                onPreview={onPreview}
            />

            <Box sx={{ p: 0 }}>{children}</Box>

            <Box
                sx={{
                    p: 2,
                    borderTop: "1px solid #e0e0e0",
                    bgcolor: "#fafafa",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Typography variant="body2" color="text.secondary">
                    {resume.basicDetails.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    Last updated: {new Date().toLocaleDateString()}
                </Typography>
            </Box>
        </Paper>
    )
}

export default ResumeCard
