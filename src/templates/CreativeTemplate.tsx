import type React from "react"
import {
    Box,
    Typography,
    Paper,
    Grid,
    Avatar,
    Chip,
    LinearProgress,
    Link,
    Card,
    CardContent,
    Stack,
} from "@mui/material"
import {
    Email,
    Phone,
    LocationOn,
    Work,
    School,
    Code,
    Star,
    Language,
    CalendarToday,
    Business,
    Group,
} from "@mui/icons-material"
import type { ResumeData } from "../types/resume"

interface CreativeTemplateProps {
    data: ResumeData
}

const CreativeTemplate: React.FC<CreativeTemplateProps> = ({ data }) => {
    const { basicDetails, education, experience, project, skill, socialProfile, fontConfig } = data

    const getContactInfo = () => {
        const contacts = []
        if (basicDetails.email) contacts.push({ icon: <Email />, text: basicDetails.email, color: "#e74c3c" })
        if (basicDetails.phone) contacts.push({ icon: <Phone />, text: basicDetails.phone, color: "#27ae60" })
        if (basicDetails.address || basicDetails.city || basicDetails.state) {
            const address = [basicDetails.address, basicDetails.city, basicDetails.state, basicDetails.pincode]
                .filter(Boolean)
                .join(", ")
            if (address) contacts.push({ icon: <LocationOn />, text: address, color: "#f39c12" })
        }
        return contacts
    }

    const formatDateRange = (start?: string, end?: string) => {
        if (!start && !end) return ""
        if (start && end) return `${start} - ${end}`
        if (start) return `${start} - Present`
        return end || ""
    }

    const getSkillColor = (level: number) => {
        if (level >= 80) return "#27ae60"
        if (level >= 60) return "#f39c12"
        if (level >= 40) return "#e67e22"
        return "#e74c3c"
    }

    return (
        <Paper elevation={0} sx={{ maxWidth: 800, mx: "auto", p: 4, fontFamily: fontConfig?.bodyFont || "Arial" }}>
            {/* Header with Gradient Background */}
            <Box
                sx={{
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    p: 4,
                    borderRadius: 2,
                    mb: 4,
                    textAlign: "center",
                }}
            >
                {basicDetails.image && (
                    <Avatar
                        src={basicDetails.image}
                        sx={{
                            width: 120,
                            height: 120,
                            mx: "auto",
                            mb: 2,
                            border: "4px solid rgba(255,255,255,0.3)",
                        }}
                    />
                )}
                <Typography
                    variant="h3"
                    sx={{
                        fontWeight: "bold",
                        fontSize: fontConfig?.nameSize || 36,
                        mb: 1,
                        textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                    }}
                >
                    {basicDetails.name}
                </Typography>

                {basicDetails.intro && (
                    <Typography
                        variant="h6"
                        sx={{
                            fontSize: fontConfig?.introSize || 18,
                            opacity: 0.9,
                            maxWidth: 600,
                            mx: "auto",
                            mb: 3,
                        }}
                    >
                        {basicDetails.intro}
                    </Typography>
                )}

                <Stack direction="row" spacing={3} justifyContent="center" flexWrap="wrap">
                    {getContactInfo().map((contact, index) => (
                        <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Box sx={{ color: contact.color }}>{contact.icon}</Box>
                            <Typography variant="body1" sx={{ fontSize: fontConfig?.contactSize || 14 }}>
                                {contact.text}
                            </Typography>
                        </Box>
                    ))}
                </Stack>

                {socialProfile.length > 0 && (
                    <Box sx={{ mt: 2, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1 }}>
                        {socialProfile.map(
                            (profile, index) =>
                                profile.url && (
                                    <Link key={index} href={profile.url} target="_blank" rel="noopener">
                                        <Chip
                                            icon={<Language />}
                                            label={profile.platform || "Link"}
                                            sx={{
                                                bgcolor: "rgba(255,255,255,0.2)",
                                                color: "white",
                                                "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
                                            }}
                                            size="small"
                                        />
                                    </Link>
                                ),
                        )}
                    </Box>
                )}
            </Box>

            <Grid container spacing={4}>
                {/* Main Content */}
                <Grid size={{ xs: 12, md: 8 }}>
                    {/* Experience Section */}
                    {experience.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: "bold",
                                    color: "#2c3e50",
                                    mb: 3,
                                    fontSize: fontConfig?.headingSize || 24,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                }}
                            >
                                <Work sx={{ color: "#3498db" }} /> Experience
                            </Typography>
                            <Stack spacing={3}>
                                {experience.map((exp, index) => (
                                    <Card
                                        key={index}
                                        sx={{
                                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                            borderLeft: "4px solid #3498db",
                                            transition: "transform 0.2s",
                                            "&:hover": { transform: "translateY(-2px)" },
                                        }}
                                    >
                                        <CardContent>
                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    fontWeight: "bold",
                                                    color: "#2c3e50",
                                                    fontSize: fontConfig?.itemSize || 18,
                                                }}
                                            >
                                                {exp.position}
                                            </Typography>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                                                <Business sx={{ color: "#3498db", fontSize: 16 }} />
                                                <Typography variant="subtitle1" sx={{ color: "#3498db", fontWeight: "bold" }}>
                                                    {exp.organization}
                                                </Typography>
                                            </Box>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2, flexWrap: "wrap" }}>
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                                    <LocationOn sx={{ color: "#e74c3c", fontSize: 16 }} />
                                                    <Typography variant="body2" sx={{ color: "#666" }}>
                                                        {exp.joiningLocation}
                                                    </Typography>
                                                </Box>
                                                {(exp.joiningDate || exp.leavingDate) && (
                                                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                                        <CalendarToday sx={{ color: "#f39c12", fontSize: 16 }} />
                                                        <Typography variant="body2" sx={{ color: "#666" }}>
                                                            {formatDateRange(exp.joiningDate, exp.leavingDate)}
                                                        </Typography>
                                                    </Box>
                                                )}
                                                {exp.CTC && (
                                                    <Typography variant="body2" sx={{ color: "#27ae60", fontWeight: "bold" }}>
                                                        {exp.CTC}
                                                    </Typography>
                                                )}
                                            </Box>
                                            {exp.technologies && exp.technologies.length > 0 && (
                                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                                    {exp.technologies.map((tech, techIndex) => (
                                                        <Chip
                                                            key={techIndex}
                                                            label={tech}
                                                            size="small"
                                                            sx={{
                                                                bgcolor: "#ecf0f1",
                                                                color: "#2c3e50",
                                                                fontWeight: "bold",
                                                            }}
                                                        />
                                                    ))}
                                                </Box>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </Stack>
                        </Box>
                    )}

                    {/* Projects Section */}
                    {project.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: "bold",
                                    color: "#2c3e50",
                                    mb: 3,
                                    fontSize: fontConfig?.headingSize || 24,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                }}
                            >
                                <Code sx={{ color: "#e74c3c" }} /> Projects
                            </Typography>
                            <Stack spacing={3}>
                                {project.map((proj, index) => (
                                    <Card
                                        key={index}
                                        sx={{
                                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                            borderLeft: "4px solid #e74c3c",
                                            transition: "transform 0.2s",
                                            "&:hover": { transform: "translateY(-2px)" },
                                        }}
                                    >
                                        <CardContent>
                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    fontWeight: "bold",
                                                    color: "#2c3e50",
                                                    fontSize: fontConfig?.itemSize || 18,
                                                    mb: 1,
                                                }}
                                            >
                                                {proj.title}
                                            </Typography>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2, flexWrap: "wrap" }}>
                                                {proj.teamSize && (
                                                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                                        <Group sx={{ color: "#3498db", fontSize: 16 }} />
                                                        <Typography variant="body2" sx={{ color: "#666" }}>
                                                            Team: {proj.teamSize}
                                                        </Typography>
                                                    </Box>
                                                )}
                                                {proj.duration && (
                                                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                                        <CalendarToday sx={{ color: "#f39c12", fontSize: 16 }} />
                                                        <Typography variant="body2" sx={{ color: "#666" }}>
                                                            {proj.duration}
                                                        </Typography>
                                                    </Box>
                                                )}
                                            </Box>
                                            <Typography variant="body1" sx={{ color: "#555", mb: 2, lineHeight: 1.6 }}>
                                                {proj.description}
                                            </Typography>
                                            {proj.technologies && proj.technologies.length > 0 && (
                                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                                    {proj.technologies.map((tech, techIndex) => (
                                                        <Chip
                                                            key={techIndex}
                                                            label={tech}
                                                            size="small"
                                                            sx={{
                                                                bgcolor: "#ffeaa7",
                                                                color: "#2d3436",
                                                                fontWeight: "bold",
                                                            }}
                                                        />
                                                    ))}
                                                </Box>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </Stack>
                        </Box>
                    )}
                </Grid>

                {/* Sidebar */}
                <Grid size={{ xs: 12, md: 4 }}>
                    {/* Education Section */}
                    {education.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: "bold",
                                    color: "#2c3e50",
                                    mb: 2,
                                    fontSize: fontConfig?.headingSize || 20,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                }}
                            >
                                <School sx={{ color: "#27ae60" }} /> Education
                            </Typography>
                            <Stack spacing={2}>
                                {education.map((edu, index) => (
                                    <Card
                                        key={index}
                                        sx={{
                                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                            borderLeft: "3px solid #27ae60",
                                        }}
                                    >
                                        <CardContent sx={{ p: 2 }}>
                                            <Typography
                                                variant="subtitle1"
                                                sx={{
                                                    fontWeight: "bold",
                                                    color: "#2c3e50",
                                                    fontSize: fontConfig?.itemSize || 14,
                                                }}
                                            >
                                                {edu.degree}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: "#27ae60", fontWeight: "bold" }}>
                                                {edu.institution}
                                            </Typography>
                                            {edu.location && (
                                                <Typography variant="body2" sx={{ color: "#666" }}>
                                                    {edu.location}
                                                </Typography>
                                            )}
                                            <Typography variant="body2" sx={{ color: "#666" }}>
                                                {formatDateRange(edu.startYear, edu.endYear)}
                                            </Typography>
                                            {edu.percentage && (
                                                <Typography variant="body2" sx={{ color: "#e74c3c", fontWeight: "bold" }}>
                                                    {edu.percentage}
                                                </Typography>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </Stack>
                        </Box>
                    )}

                    {/* Skills Section */}
                    {skill.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: "bold",
                                    color: "#2c3e50",
                                    mb: 2,
                                    fontSize: fontConfig?.headingSize || 20,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                }}
                            >
                                <Star sx={{ color: "#f39c12" }} /> Skills
                            </Typography>
                            <Card sx={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
                                <CardContent>
                                    <Stack spacing={2}>
                                        {skill.map((sk, index) => (
                                            <Box key={index}>
                                                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                                                    <Typography
                                                        variant="body2"
                                                        sx={{
                                                            fontWeight: "bold",
                                                            fontSize: fontConfig?.itemSize || 12,
                                                        }}
                                                    >
                                                        {sk.skillName}
                                                    </Typography>
                                                    <Typography
                                                        variant="body2"
                                                        sx={{
                                                            color: getSkillColor(sk.level),
                                                            fontWeight: "bold",
                                                        }}
                                                    >
                                                        {sk.level}%
                                                    </Typography>
                                                </Box>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={sk.level}
                                                    sx={{
                                                        height: 8,
                                                        borderRadius: 4,
                                                        bgcolor: "#ecf0f1",
                                                        "& .MuiLinearProgress-bar": {
                                                            bgcolor: getSkillColor(sk.level),
                                                            borderRadius: 4,
                                                        },
                                                    }}
                                                />
                                            </Box>
                                        ))}
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Box>
                    )}
                </Grid>
            </Grid>
        </Paper>
    )
}

export default CreativeTemplate;
