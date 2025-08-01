import type React from "react"
import { Box, Typography, Paper } from "@mui/material"
import type { ResumeData } from "../../types/resume"
import CreativeTemplate from "../../templates/CreativeTemplate"
import ModernTemplate from "../../templates/ModernTemplate"
import ProfessionalTemplate from "../../templates/ProfessionalTemplate"


interface ResumePreviewProps {
    data: ResumeData
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data }) => {
    const renderTemplate = () => {
        switch (data.template) {
            case "Modern":
                return <ModernTemplate data={data} />
            case "Professional":
                return <ProfessionalTemplate data={data} />
            case "Creative":
                return <CreativeTemplate data={data} />
            default:
                return <ModernTemplate data={data} />
        }
    }

    return (
        <Box sx={{ height: "100vh", overflow: "auto", p: 2 }}>
            <Typography variant="h6" gutterBottom>
                {data.template}
            </Typography>
            <Paper elevation={3} sx={{ p: 2, minHeight: "calc(100vh - 100px)" }}>
                {renderTemplate()}
            </Paper>
        </Box>
    )
}

export default ResumePreview
