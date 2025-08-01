export interface BasicDetails {
    name: string
    email: string
    phone?: string
    address?: string
    city?: string
    state?: string
    pincode?: string
    intro?: string
    image?: string
}

export interface Education {
    degree: string
    institution: string
    percentage?: string
    startYear?: string
    endYear?: string
    location?: string
}

export interface Experience {
    organization: string
    joiningLocation: string
    position: string
    CTC?: string
    joiningDate?: string
    leavingDate?: string
    technologies?: string[]
}

export interface Project {
    title: string
    teamSize?: number
    duration?: string
    technologies?: string[]
    description: string
}

export interface Skill {
    skillName: string
    level: number
}

export interface SocialProfile {
    platform?: string
    url?: string
}

export interface FontConfig {
    nameSize?: number
    introSize?: number
    contactSize?: number
    headingSize?: number
    itemSize?: number
    bodyFont?: string
}

export interface ResumeData {
    _id: string;
    userId: string;
    template: string;
    resumeName: string;
    basicDetails: BasicDetails;
    education: Education[];
    experience: Experience[];
    project: Project[];
    skill: Skill[];
    socialProfile: SocialProfile[];
    fontConfig?: FontConfig;
}
