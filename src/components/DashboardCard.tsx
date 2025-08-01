import type React from "react"
import { Card, CardContent, Box, Typography, Chip, Button, alpha } from "@mui/material"
import { Visibility, Edit } from "@mui/icons-material"

interface DashBoardCardProps {
    name: string
    description: string
    color: string
    isSelected: boolean
    preview: React.ReactNode
    onSelect: () => void
    onPreview: () => void
    onUse: () => void
}

const DashBoardCard: React.FC<DashBoardCardProps> = ({
    name,
    description,
    color,
    isSelected,
    preview,
    onSelect,
    onPreview,
    onUse,
}) => {
    return (
        <Card
            sx={{
                cursor: "pointer",
                transition: "all 0.3s ease",
                border: isSelected ? `2px solid ${color}` : "2px solid transparent",
                boxShadow: isSelected ? `0 8px 32px ${alpha(color, 0.3)}` : 2,
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: `0 12px 40px ${alpha(color, 0.2)}`,
                },
                position: "relative",
                overflow: "hidden",
            }}
            onClick={onSelect}
        >
            {/* Template Preview */}
            <Box
                sx={{
                    height: 200,
                    overflow: "hidden",
                    position: "relative",
                    bgcolor: "#f5f5f5",
                    "&::after": {
                        content: '""',
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 40,
                        background: "linear-gradient(transparent, rgba(255,255,255,0.9))",
                        pointerEvents: "none",
                    },
                }}
            >
                <Box
                    sx={{
                        transform: "scale(0.25)",
                        transformOrigin: "top left",
                        width: "400%",
                        height: "400%",
                        pointerEvents: "none",
                    }}
                >
                    {preview}
                </Box>
            </Box>

            <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: "#333" }}>
                        {name}
                    </Typography>
                    <Chip
                        label={isSelected ? "Selected" : "Available"}
                        size="small"
                        sx={{
                            bgcolor: isSelected ? color : alpha(color, 0.1),
                            color: isSelected ? "white" : color,
                            fontWeight: 600,
                        }}
                    />
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 40 }}>
                    {description}
                </Typography>

                <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<Visibility />}
                        onClick={(e) => {
                            e.stopPropagation()
                            onPreview()
                        }}
                        sx={{ flex: 1 }}
                    >
                        Preview
                    </Button>
                    <Button
                        size="small"
                        variant="contained"
                        startIcon={<Edit />}
                        onClick={(e) => {
                            e.stopPropagation()
                            onUse()
                        }}
                        sx={{
                            flex: 1,
                            bgcolor: color,
                            "&:hover": { bgcolor: alpha(color, 0.8) },
                        }}
                    >
                        Use Template
                    </Button>
                </Box>
            </CardContent>
        </Card>
    )
}

export default DashBoardCard
