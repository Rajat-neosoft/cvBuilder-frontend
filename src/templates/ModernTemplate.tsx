import type React from "react"
import { Box, Typography, Paper, Grid, Avatar, Chip, LinearProgress, Link } from "@mui/material"
import { Email, Phone, LocationOn, Language } from "@mui/icons-material"
import type { ResumeData } from "../types/resume"

interface ModernTemplateProps {
    data: ResumeData
}

const ModernTemplate: React.FC<ModernTemplateProps> = ({ data }) => {
    const { basicDetails, education, experience, project, skill, socialProfile, fontConfig } = data

    const getContactInfo = () => {
        const contacts = []
        if (basicDetails.email) contacts.push({ icon: <Email />, text: basicDetails.email })
        if (basicDetails.phone) contacts.push({ icon: <Phone />, text: basicDetails.phone })
        if (basicDetails.address || basicDetails.city || basicDetails.state) {
            const address = [basicDetails.address, basicDetails.city, basicDetails.state, basicDetails.pincode]
                .filter(Boolean)
                .join(", ")
            if (address) contacts.push({ icon: <LocationOn />, text: address })
        }
        return contacts
    }

    const formatDateRange = (start?: string, end?: string) => {
        if (!start && !end) return ""
        if (start && end) return `${start} - ${end}`
        if (start) return `${start} - Present`
        return end || ""
    }

    return (
        <Paper elevation={0} sx={{ maxWidth: 800, mx: "auto", fontFamily: fontConfig?.bodyFont || "Arial" }}>
            <Grid container>
                {/* Left Sidebar */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Box sx={{ bgcolor: "#2c3e50", color: "white", p: 3, minHeight: "100vh" }}>
                        {/* Profile Section */}
                        <Box sx={{ textAlign: "center", mb: 4 }}>
                            {basicDetails.image && (
                                <Avatar
                                    src={basicDetails.image}
                                    sx={{ width: 100, height: 100, mx: "auto", mb: 2, border: "3px solid white" }}
                                />
                            )}
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: "bold",
                                    fontSize: fontConfig?.nameSize || 24,
                                    mb: 1,
                                }}
                            >
                                {basicDetails.name}
                            </Typography>
                        </Box>

                        {/* Contact Info */}
                        <Box sx={{ mb: 4 }}>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: "bold",
                                    mb: 2,
                                    fontSize: fontConfig?.headingSize || 18,
                                    borderBottom: "2px solid #34495e",
                                    pb: 1,
                                }}
                            >
                                CONTACT
                            </Typography>
                            {getContactInfo().map((contact, index) => (
                                <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                                    {contact.icon}
                                    <Typography variant="body2" sx={{ fontSize: fontConfig?.contactSize || 12 }}>
                                        {contact.text}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>

                        {/* Social Profiles */}
                        {socialProfile.length > 0 && (
                            <Box sx={{ mb: 4 }}>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: "bold",
                                        mb: 2,
                                        fontSize: fontConfig?.headingSize || 18,
                                        borderBottom: "2px solid #34495e",
                                        pb: 1,
                                    }}
                                >
                                    SOCIAL
                                </Typography>
                                {socialProfile.map(
                                    (profile, index) =>
                                        profile.url && (
                                            <Box key={index} sx={{ mb: 1 }}>
                                                <Link
                                                    href={profile.url}
                                                    target="_blank"
                                                    rel="noopener"
                                                    sx={{ color: "white", textDecoration: "none", display: "flex", alignItems: "center", gap: 1 }}
                                                >
                                                    <Language fontSize="small" />
                                                    <Typography variant="body2" sx={{ fontSize: fontConfig?.itemSize || 12 }}>
                                                        {profile.platform || "Link"}
                                                    </Typography>
                                                </Link>
                                            </Box>
                                        ),
                                )}
                            </Box>
                        )}

                        {/* Skills */}
                        {skill.length > 0 && (
                            <Box sx={{ mb: 4 }}>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: "bold",
                                        mb: 2,
                                        fontSize: fontConfig?.headingSize || 18,
                                        borderBottom: "2px solid #34495e",
                                        pb: 1,
                                    }}
                                >
                                    SKILLS
                                </Typography>
                                {skill.map((sk, index) => (
                                    <Box key={index} sx={{ mb: 2 }}>
                                        <Typography variant="body2" sx={{ mb: 0.5, fontSize: fontConfig?.itemSize || 12 }}>
                                            {sk.skillName}
                                        </Typography>
                                        <LinearProgress
                                            variant="determinate"
                                            value={sk.level}
                                            sx={{
                                                height: 4,
                                                borderRadius: 2,
                                                bgcolor: "#34495e",
                                                "& .MuiLinearProgress-bar": {
                                                    bgcolor: "#3498db",
                                                },
                                            }}
                                        />
                                        <Typography variant="caption" sx={{ color: "#bdc3c7" }}>
                                            {sk.level}%
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        )}
                    </Box>
                </Grid>

                {/* Right Content */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <Box sx={{ p: 4 }}>
                        {/* Introduction */}
                        {basicDetails.intro && (
                            <Box sx={{ mb: 4 }}>
                                <Typography
                                    variant="h5"
                                    sx={{
                                        fontWeight: "bold",
                                        color: "#2c3e50",
                                        mb: 2,
                                        fontSize: fontConfig?.headingSize || 20,
                                        borderBottom: "2px solid #3498db",
                                        pb: 1,
                                    }}
                                >
                                    PROFILE
                                </Typography>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: "#555",
                                        fontSize: fontConfig?.introSize || 14,
                                        lineHeight: 1.6,
                                    }}
                                >
                                    {basicDetails.intro}
                                </Typography>
                            </Box>
                        )}

                        {/* Experience */}
                        {experience.length > 0 && (
                            <Box sx={{ mb: 4 }}>
                                <Typography
                                    variant="h5"
                                    sx={{
                                        fontWeight: "bold",
                                        color: "#2c3e50",
                                        mb: 2,
                                        fontSize: fontConfig?.headingSize || 20,
                                        borderBottom: "2px solid #3498db",
                                        pb: 1,
                                    }}
                                >
                                    EXPERIENCE
                                </Typography>
                                {experience.map((exp, index) => (
                                    <Box key={index} sx={{ mb: 3, position: "relative", pl: 2 }}>
                                        <Box
                                            sx={{
                                                position: "absolute",
                                                left: -6,
                                                top: 8,
                                                width: 12,
                                                height: 12,
                                                bgcolor: "#3498db",
                                                borderRadius: "50%",
                                            }}
                                        />
                                        <Typography
                                            variant="h6"
                                            sx={{ fontWeight: "bold", color: "#2c3e50", fontSize: fontConfig?.itemSize || 16 }}
                                        >
                                            {exp.position}
                                        </Typography>
                                        <Typography variant="subtitle1" sx={{ color: "#3498db", fontWeight: "bold" }}>
                                            {exp.organization}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: "#666", mb: 1 }}>
                                            {exp.joiningLocation} • {formatDateRange(exp.joiningDate, exp.leavingDate)}
                                            {exp.CTC && ` • ${exp.CTC}`}
                                        </Typography>
                                        {exp.technologies && exp.technologies.length > 0 && (
                                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 1 }}>
                                                {exp.technologies.map((tech, techIndex) => (
                                                    <Chip
                                                        key={techIndex}
                                                        label={tech}
                                                        size="small"
                                                        sx={{ bgcolor: "#ecf0f1", color: "#2c3e50" }}
                                                    />
                                                ))}
                                            </Box>
                                        )}
                                    </Box>
                                ))}
                            </Box>
                        )}

                        {/* Education */}
                        {education.length > 0 && (
                            <Box sx={{ mb: 4 }}>
                                <Typography
                                    variant="h5"
                                    sx={{
                                        fontWeight: "bold",
                                        color: "#2c3e50",
                                        mb: 2,
                                        fontSize: fontConfig?.headingSize || 20,
                                        borderBottom: "2px solid #3498db",
                                        pb: 1,
                                    }}
                                >
                                    EDUCATION
                                </Typography>
                                {education.map((edu, index) => (
                                    <Box key={index} sx={{ mb: 2, position: "relative", pl: 2 }}>
                                        <Box
                                            sx={{
                                                position: "absolute",
                                                left: -6,
                                                top: 8,
                                                width: 12,
                                                height: 12,
                                                bgcolor: "#3498db",
                                                borderRadius: "50%",
                                            }}
                                        />
                                        <Typography
                                            variant="h6"
                                            sx={{ fontWeight: "bold", color: "#2c3e50", fontSize: fontConfig?.itemSize || 16 }}
                                        >
                                            {edu.degree}
                                        </Typography>
                                        <Typography variant="subtitle1" sx={{ color: "#3498db" }}>
                                            {edu.institution}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: "#666" }}>
                                            {formatDateRange(edu.startYear, edu.endYear)}
                                            {edu.percentage && ` • ${edu.percentage}`}
                                            {edu.location && ` • ${edu.location}`}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        )}

                        {/* Projects */}
                        {project.length > 0 && (
                            <Box sx={{ mb: 4 }}>
                                <Typography
                                    variant="h5"
                                    sx={{
                                        fontWeight: "bold",
                                        color: "#2c3e50",
                                        mb: 2,
                                        fontSize: fontConfig?.headingSize || 20,
                                        borderBottom: "2px solid #3498db",
                                        pb: 1,
                                    }}
                                >
                                    PROJECTS
                                </Typography>
                                {project.map((proj, index) => (
                                    <Box key={index} sx={{ mb: 3 }}>
                                        <Typography
                                            variant="h6"
                                            sx={{ fontWeight: "bold", color: "#2c3e50", fontSize: fontConfig?.itemSize || 16 }}
                                        >
                                            {proj.title}
                                        </Typography>
                                        {(proj.teamSize || proj.duration) && (
                                            <Typography variant="body2" sx={{ color: "#666", mb: 1 }}>
                                                {proj.teamSize && `Team Size: ${proj.teamSize}`}
                                                {proj.teamSize && proj.duration && " • "}
                                                {proj.duration && `Duration: ${proj.duration}`}
                                            </Typography>
                                        )}
                                        <Typography variant="body2" sx={{ color: "#555", mb: 1 }}>
                                            {proj.description}
                                        </Typography>
                                        {proj.technologies && proj.technologies.length > 0 && (
                                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                                {proj.technologies.map((tech, techIndex) => (
                                                    <Chip
                                                        key={techIndex}
                                                        label={tech}
                                                        size="small"
                                                        sx={{ bgcolor: "#ecf0f1", color: "#2c3e50" }}
                                                    />
                                                ))}
                                            </Box>
                                        )}
                                    </Box>
                                ))}
                            </Box>
                        )}
                    </Box>
                </Grid>
            </Grid>
        </Paper>
    )
}

export default ModernTemplate
