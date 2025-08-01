import React, { useEffect, useState } from "react"
import {
    Box,
    TextField,
    Typography,
    Button,
    Card,
    CardContent,
    IconButton,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Chip,
    Slider,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Alert,
} from "@mui/material"
import { Add, Delete, ExpandMore, Person, School, Work, Code, Star, Language, Settings } from "@mui/icons-material"
import { Controller } from "react-hook-form"
import type { ResumeData } from "../../types/resume"
import { useResumeForm } from "../../hooks/useResume"

interface ResumeFormProps {
    initialData?: Partial<ResumeData>
    onSave: (data: ResumeData) => Promise<void>
    isLoading?: boolean
    onChange?: (data: ResumeData) => void
}

const ResumeForm: React.FC<ResumeFormProps> = ({ initialData, onSave, isLoading = false, onChange }) => {
    const { form, educationFields, experienceFields, projectFields, skillFields, socialProfileFields } =
        useResumeForm(initialData)
    const [techInput, setTechInput] = useState<{ [key: string]: string }>({})

    const {
        handleSubmit,
        control,
        formState: { errors, isValid },
        watch,
    } = form

    useEffect(() => {
        const subscription = watch((value) => {
            if (onChange && value) {
                onChange(value as ResumeData)
            }
        })
        return () => subscription.unsubscribe()
    }, [watch, onChange])

    const onSubmit = async (data: ResumeData) => {
        try {
            await onSave(data)
        } catch (error) {
            console.error("Error saving resume:", error)
        }
    }

    const addTechnology = (fieldName: string, index: number) => {
        const inputKey = `${fieldName}-${index}`
        const tech = techInput[inputKey]?.trim()
        if (tech) {
            const currentTechs = watch(`${fieldName}.${index}.technologies` as any) || []
            form.setValue(`${fieldName}.${index}.technologies` as any, [...currentTechs, tech])
            setTechInput({ ...techInput, [inputKey]: "" })
        }
    }

    const removeTechnology = (fieldName: string, index: number, techIndex: number) => {
        const currentTechs = watch(`${fieldName}.${index}.technologies` as any) || []
        const updatedTechs = currentTechs.filter((_: string, i: number) => i !== techIndex)
        form.setValue(`${fieldName}.${index}.technologies` as any, updatedTechs)
    }

    const getInvalidFields = () => {
        const invalids = [];
        if (errors.resumeName) invalids.push("Resume Name");
        if (errors.template) invalids.push("Template");
        if (errors.basicDetails?.name) invalids.push("Full Name");
        if (errors.basicDetails?.email) invalids.push("Email");
        if (errors.education) {
            errors.education.forEach((e, i) => {
                if (e?.degree) invalids.push(`Education #${i + 1} Degree`);
                if (e?.institution) invalids.push(`Education #${i + 1} Institution`);
            });
        }
        if (errors.experience) {
            errors.experience.forEach((e, i) => {
                if (e?.organization) invalids.push(`Experience #${i + 1} Organization`);
                if (e?.position) invalids.push(`Experience #${i + 1} Position`);
                if (e?.joiningLocation) invalids.push(`Experience #${i + 1} Location`);
            });
        }
        if (errors.project) {
            errors.project.forEach((e, i) => {
                if (e?.title) invalids.push(`Project #${i + 1} Title`);
                if (e?.description) invalids.push(`Project #${i + 1} Description`);
            });
        }
        if (errors.skill) {
            errors.skill.forEach((e, i) => {
                if (e?.skillName) invalids.push(`Skill #${i + 1} Name`);
            });
        }
        if (errors.socialProfile) {
            errors.socialProfile.forEach((e, i) => {
                if (e?.url) invalids.push(`Social Profile #${i + 1} URL`);
            });
        }
        return invalids;
    };

    return (
        <Box sx={{ height: "100vh", overflow: "auto", p: 2 }}>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Typography variant="h5" gutterBottom sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Person /> Resume Builder
                </Typography>

                {/* Resume Name and Template */}
                <Card sx={{ mb: 2 }}>
                    <CardContent>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12 }}>
                                <Controller
                                    name="resumeName"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label="Resume Name"
                                            fullWidth
                                            error={!!errors.resumeName}
                                            helperText={errors.resumeName?.message}
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <Controller
                                    name="template"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth>
                                            <InputLabel>Template</InputLabel>
                                            <Select {...field} label="Template">
                                                <MenuItem value="Modern">Modern Clean</MenuItem>
                                                <MenuItem value="Professional">Professional</MenuItem>
                                                <MenuItem value="Creative">Creative</MenuItem>
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                {/* Basic Details */}
                <Accordion defaultExpanded>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography variant="h6" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Person /> Basic Details
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Controller
                                    name="basicDetails.name"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label="Full Name"
                                            fullWidth
                                            error={!!errors.basicDetails?.name}
                                            helperText={errors.basicDetails?.name?.message}
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Controller
                                    name="basicDetails.email"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label="Email"
                                            type="email"
                                            fullWidth
                                            error={!!errors.basicDetails?.email}
                                            helperText={errors.basicDetails?.email?.message}
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Controller
                                    name="basicDetails.phone"
                                    control={control}
                                    render={({ field }) => <TextField {...field} label="Phone" fullWidth />}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Controller
                                    name="basicDetails.address"
                                    control={control}
                                    render={({ field }) => <TextField {...field} label="Address" fullWidth />}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 4 }}>
                                <Controller
                                    name="basicDetails.city"
                                    control={control}
                                    render={({ field }) => <TextField {...field} label="City" fullWidth />}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 4 }}>
                                <Controller
                                    name="basicDetails.state"
                                    control={control}
                                    render={({ field }) => <TextField {...field} label="State" fullWidth />}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 4 }}>
                                <Controller
                                    name="basicDetails.pincode"
                                    control={control}
                                    render={({ field }) => <TextField {...field} label="Pincode" fullWidth />}
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <Controller
                                    name="basicDetails.intro"
                                    control={control}
                                    render={({ field }) => <TextField {...field} label="Introduction" multiline rows={3} fullWidth />}
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <Controller
                                    name="basicDetails.image"
                                    control={control}
                                    render={({ field }) => <TextField {...field} label="Profile Image URL" fullWidth />}
                                />
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>

                {/* Education */}
                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography variant="h6" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <School /> Education ({educationFields.fields.length})
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        {educationFields.fields.map((field, index) => (
                            <Card key={field.id} sx={{ mb: 2 }}>
                                <CardContent>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                                        <Typography variant="subtitle1">Education {index + 1}</Typography>
                                        <IconButton color="error" onClick={() => educationFields.remove(index)} size="small">
                                            <Delete />
                                        </IconButton>
                                    </Box>
                                    <Grid container spacing={2}>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`education.${index}.degree`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Degree"
                                                        fullWidth
                                                        error={!!errors.education?.[index]?.degree}
                                                        helperText={errors.education?.[index]?.degree?.message}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`education.${index}.institution`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Institution"
                                                        fullWidth
                                                        error={!!errors.education?.[index]?.institution}
                                                        helperText={errors.education?.[index]?.institution?.message}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 4 }}>
                                            <Controller
                                                name={`education.${index}.percentage`}
                                                control={control}
                                                render={({ field }) => <TextField {...field} label="Percentage/GPA" fullWidth />}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 4 }}>
                                            <Controller
                                                name={`education.${index}.startYear`}
                                                control={control}
                                                render={({ field }) => <TextField {...field} label="Start Year" fullWidth />}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 4 }}>
                                            <Controller
                                                name={`education.${index}.endYear`}
                                                control={control}
                                                render={({ field }) => <TextField {...field} label="End Year" fullWidth />}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12 }}>
                                            <Controller
                                                name={`education.${index}.location`}
                                                control={control}
                                                render={({ field }) => <TextField {...field} label="Location" fullWidth />}
                                            />
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        ))}
                        <Button
                            startIcon={<Add />}
                            onClick={() =>
                                educationFields.append({
                                    degree: "",
                                    institution: "",
                                    percentage: "",
                                    startYear: "",
                                    endYear: "",
                                    location: "",
                                })
                            }
                            variant="outlined"
                            fullWidth
                        >
                            Add Education
                        </Button>
                    </AccordionDetails>
                </Accordion>

                {/* Experience */}
                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography variant="h6" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Work /> Experience ({experienceFields.fields.length})
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        {experienceFields.fields.map((field, index) => (
                            <Card key={field.id} sx={{ mb: 2 }}>
                                <CardContent>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                                        <Typography variant="subtitle1">Experience {index + 1}</Typography>
                                        <IconButton color="error" onClick={() => experienceFields.remove(index)} size="small">
                                            <Delete />
                                        </IconButton>
                                    </Box>
                                    <Grid container spacing={2}>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`experience.${index}.organization`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Organization"
                                                        fullWidth
                                                        error={!!errors.experience?.[index]?.organization}
                                                        helperText={errors.experience?.[index]?.organization?.message}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`experience.${index}.position`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Position"
                                                        fullWidth
                                                        error={!!errors.experience?.[index]?.position}
                                                        helperText={errors.experience?.[index]?.position?.message}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`experience.${index}.joiningLocation`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Location"
                                                        fullWidth
                                                        error={!!errors.experience?.[index]?.joiningLocation}
                                                        helperText={errors.experience?.[index]?.joiningLocation?.message}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`experience.${index}.CTC`}
                                                control={control}
                                                render={({ field }) => <TextField {...field} label="CTC/Salary" fullWidth />}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`experience.${index}.joiningDate`}
                                                control={control}
                                                render={({ field }) => <TextField {...field} label="Joining Date" fullWidth />}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`experience.${index}.leavingDate`}
                                                control={control}
                                                render={({ field }) => <TextField {...field} label="Leaving Date" fullWidth />}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12 }}>
                                            <Box sx={{ mb: 1 }}>
                                                <Typography variant="body2" color="textSecondary">
                                                    Technologies
                                                </Typography>
                                                <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
                                                    <TextField
                                                        size="small"
                                                        placeholder="Add technology"
                                                        value={techInput[`experience-${index}`] || ""}
                                                        onChange={(e) =>
                                                            setTechInput({
                                                                ...techInput,
                                                                [`experience-${index}`]: e.target.value,
                                                            })
                                                        }
                                                        onKeyPress={(e) => {
                                                            if (e.key === "Enter") {
                                                                e.preventDefault()
                                                                addTechnology("experience", index)
                                                            }
                                                        }}
                                                    />
                                                    <Button size="small" onClick={() => addTechnology("experience", index)}>
                                                        Add
                                                    </Button>
                                                </Box>
                                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                                    {(watch(`experience.${index}.technologies`) || []).map((tech: string, techIndex: number) => (
                                                        <Chip
                                                            key={techIndex}
                                                            label={tech}
                                                            size="small"
                                                            onDelete={() => removeTechnology("experience", index, techIndex)}
                                                        />
                                                    ))}
                                                </Box>
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        ))}
                        <Button
                            startIcon={<Add />}
                            onClick={() =>
                                experienceFields.append({
                                    organization: "",
                                    joiningLocation: "",
                                    position: "",
                                    CTC: "",
                                    joiningDate: "",
                                    leavingDate: "",
                                    technologies: [],
                                })
                            }
                            variant="outlined"
                            fullWidth
                        >
                            Add Experience
                        </Button>
                    </AccordionDetails>
                </Accordion>

                {/* Projects */}
                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography variant="h6" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Code /> Projects ({projectFields.fields.length})
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        {projectFields.fields.map((field, index) => (
                            <Card key={field.id} sx={{ mb: 2 }}>
                                <CardContent>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                                        <Typography variant="subtitle1">Project {index + 1}</Typography>
                                        <IconButton color="error" onClick={() => projectFields.remove(index)} size="small">
                                            <Delete />
                                        </IconButton>
                                    </Box>
                                    <Grid container spacing={2}>
                                        <Grid size={{ xs: 12 }}>
                                            <Controller
                                                name={`project.${index}.title`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Project Title"
                                                        fullWidth
                                                        error={!!errors.project?.[index]?.title}
                                                        helperText={errors.project?.[index]?.title?.message}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`project.${index}.teamSize`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Team Size"
                                                        type="number"
                                                        fullWidth
                                                        onChange={(e) => field.onChange(Number.parseInt(e.target.value) || undefined)}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`project.${index}.duration`}
                                                control={control}
                                                render={({ field }) => <TextField {...field} label="Duration" fullWidth />}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12 }}>
                                            <Controller
                                                name={`project.${index}.description`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Description"
                                                        multiline
                                                        rows={3}
                                                        fullWidth
                                                        error={!!errors.project?.[index]?.description}
                                                        helperText={errors.project?.[index]?.description?.message}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12 }}>
                                            <Box sx={{ mb: 1 }}>
                                                <Typography variant="body2" color="textSecondary">
                                                    Technologies
                                                </Typography>
                                                <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
                                                    <TextField
                                                        size="small"
                                                        placeholder="Add technology"
                                                        value={techInput[`project-${index}`] || ""}
                                                        onChange={(e) =>
                                                            setTechInput({
                                                                ...techInput,
                                                                [`project-${index}`]: e.target.value,
                                                            })
                                                        }
                                                        onKeyPress={(e) => {
                                                            if (e.key === "Enter") {
                                                                e.preventDefault()
                                                                addTechnology("project", index)
                                                            }
                                                        }}
                                                    />
                                                    <Button size="small" onClick={() => addTechnology("project", index)}>
                                                        Add
                                                    </Button>
                                                </Box>
                                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                                    {(watch(`project.${index}.technologies`) || []).map((tech: string, techIndex: number) => (
                                                        <Chip
                                                            key={techIndex}
                                                            label={tech}
                                                            size="small"
                                                            onDelete={() => removeTechnology("project", index, techIndex)}
                                                        />
                                                    ))}
                                                </Box>
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        ))}
                        <Button
                            startIcon={<Add />}
                            onClick={() =>
                                projectFields.append({
                                    title: "",
                                    teamSize: undefined,
                                    duration: "",
                                    technologies: [],
                                    description: "",
                                })
                            }
                            variant="outlined"
                            fullWidth
                        >
                            Add Project
                        </Button>
                    </AccordionDetails>
                </Accordion>

                {/* Skills */}
                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography variant="h6" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Star /> Skills ({skillFields.fields.length})
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        {skillFields.fields.map((field, index) => (
                            <Card key={field.id} sx={{ mb: 2 }}>
                                <CardContent>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                                        <Typography variant="subtitle1">Skill {index + 1}</Typography>
                                        <IconButton color="error" onClick={() => skillFields.remove(index)} size="small">
                                            <Delete />
                                        </IconButton>
                                    </Box>
                                    <Grid container spacing={2}>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`skill.${index}.skillName`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Skill Name"
                                                        fullWidth
                                                        error={!!errors.skill?.[index]?.skillName}
                                                        helperText={errors.skill?.[index]?.skillName?.message}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`skill.${index}.level`}
                                                control={control}
                                                render={({ field }) => (
                                                    <Box>
                                                        <Typography variant="body2" gutterBottom>
                                                            Level: {field.value}%
                                                        </Typography>
                                                        <Slider
                                                            {...field}
                                                            min={0}
                                                            max={100}
                                                            valueLabelDisplay="auto"
                                                            onChange={(_, value) => field.onChange(value as number)}
                                                        />
                                                    </Box>
                                                )}
                                            />
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        ))}
                        <Button
                            startIcon={<Add />}
                            onClick={() =>
                                skillFields.append({
                                    skillName: "",
                                    level: 50,
                                })
                            }
                            variant="outlined"
                            fullWidth
                        >
                            Add Skill
                        </Button>
                    </AccordionDetails>
                </Accordion>

                {/* Social Profiles */}
                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography variant="h6" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Language /> Social Profiles ({socialProfileFields.fields.length})
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        {socialProfileFields.fields.map((field, index) => (
                            <Card key={field.id} sx={{ mb: 2 }}>
                                <CardContent>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                                        <Typography variant="subtitle1">Social Profile {index + 1}</Typography>
                                        <IconButton color="error" onClick={() => socialProfileFields.remove(index)} size="small">
                                            <Delete />
                                        </IconButton>
                                    </Box>
                                    <Grid container spacing={2}>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`socialProfile.${index}.platform`}
                                                control={control}
                                                render={({ field }) => <TextField {...field} label="Platform" fullWidth />}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Controller
                                                name={`socialProfile.${index}.url`}
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="URL"
                                                        fullWidth
                                                        error={!!errors.socialProfile?.[index]?.url}
                                                        helperText={errors.socialProfile?.[index]?.url?.message}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        ))}
                        <Button
                            startIcon={<Add />}
                            onClick={() =>
                                socialProfileFields.append({
                                    platform: "",
                                    url: "",
                                })
                            }
                            variant="outlined"
                            fullWidth
                        >
                            Add Social Profile
                        </Button>
                    </AccordionDetails>
                </Accordion>

                {/* Font Configuration */}
                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography variant="h6" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Settings /> Font Configuration
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Controller
                                    name="fontConfig.nameSize"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label="Name Font Size"
                                            type="number"
                                            fullWidth
                                            onChange={(e) => field.onChange(Number.parseInt(e.target.value) || undefined)}
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Controller
                                    name="fontConfig.introSize"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label="Intro Font Size"
                                            type="number"
                                            fullWidth
                                            onChange={(e) => field.onChange(Number.parseInt(e.target.value) || undefined)}
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Controller
                                    name="fontConfig.contactSize"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label="Contact Font Size"
                                            type="number"
                                            fullWidth
                                            onChange={(e) => field.onChange(Number.parseInt(e.target.value) || undefined)}
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Controller
                                    name="fontConfig.headingSize"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label="Heading Font Size"
                                            type="number"
                                            fullWidth
                                            onChange={(e) => field.onChange(Number.parseInt(e.target.value) || undefined)}
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Controller
                                    name="fontConfig.itemSize"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            label="Item Font Size"
                                            type="number"
                                            fullWidth
                                            onChange={(e) => field.onChange(Number.parseInt(e.target.value) || undefined)}
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Controller
                                    name="fontConfig.bodyFont"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControl fullWidth>
                                            <InputLabel>Body Font</InputLabel>
                                            <Select {...field} label="Body Font">
                                                <MenuItem value="Arial, sans-serif">Arial</MenuItem>
                                                <MenuItem value="Georgia, serif">Georgia</MenuItem>
                                                <MenuItem value="Times New Roman, serif">Times New Roman</MenuItem>
                                                <MenuItem value="Helvetica, sans-serif">Helvetica</MenuItem>
                                                <MenuItem value="Roboto, sans-serif">Roboto</MenuItem>
                                            </Select>
                                        </FormControl>
                                    )}
                                />
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>

                {/* Submit Button */}

                <Box sx={{ mt: 3, mb: 2 }}>
                    {!isValid && (
                        <Alert severity="warning" sx={{ mb: 2 }}>
                            Please fill in all required fields before saving.<br />
                            <b>Missing/Invalid:</b> {getInvalidFields().join(", ")}
                        </Alert>
                    )}
                    <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        fullWidth
                        disabled={!isValid || isLoading}
                        sx={{ py: 1.5 }}
                    >
                        {isLoading ? "Saving..." : "Save Resume"}
                    </Button>
                </Box>
            </form>
        </Box>
    )
}

export default ResumeForm
