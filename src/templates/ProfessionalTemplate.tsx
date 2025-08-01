import React from 'react';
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
    CardContent
} from '@mui/material';
import {
    Email,
    Phone,
    LocationOn,
    Work,
    School,
    Code,
    Star,
    Language
} from '@mui/icons-material';
import type { ResumeData } from '../types/resume';

interface ProfessionalTemplateProps {
    data: ResumeData;
}

const ProfessionalTemplate: React.FC<ProfessionalTemplateProps> = ({ data }) => {
    const { basicDetails, education, experience, project, skill, socialProfile, fontConfig } = data;

    const getContactInfo = () => {
        const contacts = [];
        if (basicDetails.email) contacts.push({ icon: <Email />, text: basicDetails.email });
        if (basicDetails.phone) contacts.push({ icon: <Phone />, text: basicDetails.phone });
        if (basicDetails.address || basicDetails.city || basicDetails.state) {
            const address = [basicDetails.address, basicDetails.city, basicDetails.state, basicDetails.pincode]
                .filter(Boolean)
                .join(', ');
            if (address) contacts.push({ icon: <LocationOn />, text: address });
        }
        return contacts;
    };

    const formatDateRange = (start?: string, end?: string) => {
        if (!start && !end) return '';
        if (start && end) return `${start} - ${end}`;
        if (start) return `${start} - Present`;
        return end || '';
    };

    return (
        <Paper elevation={0} sx={{ maxWidth: 800, mx: 'auto', p: 4, fontFamily: fontConfig?.bodyFont || 'Arial' }}>
            {/* Header Section */}
            <Box sx={{ mb: 4, textAlign: 'center' }}>
                {basicDetails.image && (
                    <Avatar
                        src={basicDetails.image}
                        sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
                    />
                )}
                <Typography
                    variant="h3"
                    sx={{
                        fontWeight: 'bold',
                        color: '#1976d2',
                        fontSize: fontConfig?.nameSize || 36,
                        mb: 1
                    }}
                >
                    {basicDetails.name}
                </Typography>

                {basicDetails.intro && (
                    <Typography
                        variant="body1"
                        sx={{
                            color: '#666',
                            fontSize: fontConfig?.introSize || 16,
                            maxWidth: 600,
                            mx: 'auto',
                            mb: 2
                        }}
                    >
                        {basicDetails.intro}
                    </Typography>
                )}

                <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
                    {getContactInfo().map((contact, index) => (
                        <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            {contact.icon}
                            <Typography variant="body2" sx={{ fontSize: fontConfig?.contactSize || 14 }}>
                                {contact.text}
                            </Typography>
                        </Box>
                    ))}
                </Box>

                {socialProfile.length > 0 && (
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 1 }}>
                        {socialProfile.map((profile, index) => (
                            profile.url && (
                                <Link key={index} href={profile.url} target="_blank" rel="noopener">
                                    <Chip
                                        icon={<Language />}
                                        label={profile.platform || 'Link'}
                                        variant="outlined"
                                        size="small"
                                    />
                                </Link>
                            )
                        ))}
                    </Box>
                )}
            </Box>

            <Grid container spacing={4}>
                {/* Left Column */}
                <Grid size={{ xs: 12, md: 8 }}>
                    {/* Experience Section */}
                    {experience.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 'bold',
                                    color: '#1976d2',
                                    mb: 2,
                                    fontSize: fontConfig?.headingSize || 20,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1
                                }}
                            >
                                <Work /> Experience
                            </Typography>
                            {experience.map((exp, index) => (
                                <Card key={index} sx={{ mb: 2, boxShadow: 1 }}>
                                    <CardContent>
                                        <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: fontConfig?.itemSize || 16 }}>
                                            {exp.position}
                                        </Typography>
                                        <Typography variant="subtitle1" sx={{ color: '#1976d2', mb: 1 }}>
                                            {exp.organization} • {exp.joiningLocation}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
                                            {formatDateRange(exp.joiningDate, exp.leavingDate)}
                                            {exp.CTC && ` • ${exp.CTC}`}
                                        </Typography>
                                        {exp.technologies && exp.technologies.length > 0 && (
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                                                {exp.technologies.map((tech, techIndex) => (
                                                    <Chip key={techIndex} label={tech} size="small" variant="outlined" />
                                                ))}
                                            </Box>
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </Box>
                    )}

                    {/* Projects Section */}
                    {project.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 'bold',
                                    color: '#1976d2',
                                    mb: 2,
                                    fontSize: fontConfig?.headingSize || 20,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1
                                }}
                            >
                                <Code /> Projects
                            </Typography>
                            {project.map((proj, index) => (
                                <Card key={index} sx={{ mb: 2, boxShadow: 1 }}>
                                    <CardContent>
                                        <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: fontConfig?.itemSize || 16 }}>
                                            {proj.title}
                                        </Typography>
                                        {(proj.teamSize || proj.duration) && (
                                            <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
                                                {proj.teamSize && `Team Size: ${proj.teamSize}`}
                                                {proj.teamSize && proj.duration && ' • '}
                                                {proj.duration && `Duration: ${proj.duration}`}
                                            </Typography>
                                        )}
                                        <Typography variant="body2" sx={{ mb: 1 }}>
                                            {proj.description}
                                        </Typography>
                                        {proj.technologies && proj.technologies.length > 0 && (
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                                                {proj.technologies.map((tech, techIndex) => (
                                                    <Chip key={techIndex} label={tech} size="small" variant="outlined" />
                                                ))}
                                            </Box>
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </Box>
                    )}
                </Grid>

                {/* Right Column */}
                <Grid size={{ xs: 12, md: 4 }}>
                    {/* Education Section */}
                    {education.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 'bold',
                                    color: '#1976d2',
                                    mb: 2,
                                    fontSize: fontConfig?.headingSize || 20,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1
                                }}
                            >
                                <School /> Education
                            </Typography>
                            {education.map((edu, index) => (
                                <Box key={index} sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: fontConfig?.itemSize || 16 }}>
                                        {edu.degree}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#1976d2' }}>
                                        {edu.institution}
                                    </Typography>
                                    {edu.location && (
                                        <Typography variant="body2" sx={{ color: '#666' }}>
                                            {edu.location}
                                        </Typography>
                                    )}
                                    <Typography variant="body2" sx={{ color: '#666' }}>
                                        {formatDateRange(edu.startYear, edu.endYear)}
                                    </Typography>
                                    {edu.percentage && (
                                        <Typography variant="body2" sx={{ color: '#666' }}>
                                            {edu.percentage}
                                        </Typography>
                                    )}
                                </Box>
                            ))}
                        </Box>
                    )}

                    {/* Skills Section */}
                    {skill.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 'bold',
                                    color: '#1976d2',
                                    mb: 2,
                                    fontSize: fontConfig?.headingSize || 20,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1
                                }}
                            >
                                <Star /> Skills
                            </Typography>
                            {skill.map((sk, index) => (
                                <Box key={index} sx={{ mb: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                        <Typography variant="body2" sx={{ fontSize: fontConfig?.itemSize || 14 }}>
                                            {sk.skillName}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: '#666' }}>
                                            {sk.level}%
                                        </Typography>
                                    </Box>
                                    <LinearProgress
                                        variant="determinate"
                                        value={sk.level}
                                        sx={{ height: 6, borderRadius: 3 }}
                                    />
                                </Box>
                            ))}
                        </Box>
                    )}
                </Grid>
            </Grid>
        </Paper>
    );
};

export default ProfessionalTemplate;
