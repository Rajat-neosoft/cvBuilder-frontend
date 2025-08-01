export const initialResumeData = {
    userId: "",
    template: "Modern",
    resumeName: "Sarah Johnson Resume",
    basicDetails: {
        name: "Sarah Johnson",
        email: "sarah.johnson@email.com",
        phone: "+1 (555) 123-4567",
        address: "123 Market Street",
        city: "San Francisco",
        state: "California",
        pincode: "94103",
        intro: "Passionate frontend developer with 6+ years of experience building scalable web applications. Expertise in React, TypeScript, and modern web technologies. Strong focus on user experience and performance optimization.",
        image: "https://example.com/sarah.jpg"
    },
    education: [
        {
            degree: "Bachelor of Science in Computer Science",
            institution: "University of California, Berkeley",
            percentage: "3.8/4.0",
            startYear: "2014",
            endYear: "2018",
            location: "Berkeley, CA"
        }
    ],
    experience: [
        {
            organization: "TechCorp Inc.",
            joiningLocation: "San Francisco, CA",
            position: "Senior Frontend Developer",
            CTC: "Not disclosed",
            joiningDate: "2022",
            leavingDate: "Present",
            technologies: ["React", "TypeScript", "Jest"],
        },
        {
            organization: "StartupXYZ",
            joiningLocation: "Remote",
            position: "Frontend Developer",
            CTC: "Not disclosed",
            joiningDate: "2020",
            leavingDate: "2022",
            technologies: ["React", "GraphQL"],
        },
        {
            organization: "Digital Agency",
            joiningLocation: "New York, NY",
            position: "Junior Developer",
            CTC: "Not disclosed",
            joiningDate: "2018",
            leavingDate: "2020",
            technologies: ["WordPress", "JavaScript"],
        }
    ],
    project: [
        {
            title: "E-commerce Platform",
            teamSize: 4,
            duration: "6 months",
            technologies: ["React", "Node.js", "MongoDB", "Stripe API"],
            description: "Full-stack e-commerce solution with React frontend and Node.js backend"
        },
        {
            title: "Task Management App",
            teamSize: 3,
            duration: "5 months",
            technologies: ["React", "TypeScript", "Socket.io", "PostgreSQL"],
            description: "Collaborative task management tool with real-time updates"
        }
    ],
    skill: [
        { skillName: "React", level: 95 },
        { skillName: "TypeScript", level: 90 },
        { skillName: "JavaScript", level: 90 },
        { skillName: "HTML/CSS", level: 85 },
        { skillName: "Node.js", level: 80 },
        { skillName: "GraphQL", level: 75 },
        { skillName: "REST APIs", level: 80 },
        { skillName: "Git", level: 85 }
    ],
    socialProfile: [
        { platform: "Website", url: "https://www.npmjs.com/package/@hookform/resolvers" },
        { platform: "LinkedIn", url: "https://www.linkedin.com/in/sarahjohnson" },
        { platform: "GitHub", url: "https://www.github.com/sarahjohnson" }
    ],
    fontConfig: {
        nameSize: 36,
        introSize: 16,
        contactSize: 14,
        headingSize: 20,
        itemSize: 16,
        bodyFont: 'Arial, sans-serif',
    },
};
