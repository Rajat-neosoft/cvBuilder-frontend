import { useForm, useFieldArray } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import type { ResumeData } from '../types/resume'
import { initialResumeData } from '../utils/data'
const resumeSchema = yup.object({
  resumeName: yup.string().required('Resume name is required'),
  template: yup.string().required('Template selection is required'),
  basicDetails: yup.object({
    name: yup.string().required('Name is required'),
    email: yup.string().email('Invalid email').required('Email is required'),
    phone: yup.string(),
    address: yup.string(),
    city: yup.string(),
    state: yup.string(),
    pincode: yup.string(),
    intro: yup.string(),
    image: yup.string(),
  }),
  education: yup.array().of(
    yup.object({
      degree: yup.string().required('Degree is required'),
      institution: yup.string().required('Institution is required'),
      percentage: yup.string(),
      startYear: yup.string(),
      endYear: yup.string(),
      location: yup.string(),
    })
  ),
  experience: yup.array().of(
    yup.object({
      organization: yup.string().required('Organization is required'),
      joiningLocation: yup.string().required('Location is required'),
      position: yup.string().required('Position is required'),
      CTC: yup.string(),
      joiningDate: yup.string(),
      leavingDate: yup.string(),
      technologies: yup.array().of(yup.string()),
    })
  ),
  project: yup.array().of(
    yup.object({
      title: yup.string().required('Project title is required'),
      teamSize: yup.number().positive().integer(),
      duration: yup.string(),
      technologies: yup.array().of(yup.string()),
      description: yup.string().required('Project description is required'),
    })
  ),
  skill: yup.array().of(
    yup.object({
      skillName: yup.string().required('Skill name is required'),
      level: yup.number().min(0).max(100).required('Skill level is required'),
    })
  ),
  socialProfile: yup.array().of(
    yup.object({
      platform: yup.string(),
      url: yup.string().url('Invalid URL'),
    })
  ),
  fontConfig: yup.object({
    nameSize: yup.number().positive(),
    introSize: yup.number().positive(),
    contactSize: yup.number().positive(),
    headingSize: yup.number().positive(),
    itemSize: yup.number().positive(),
    bodyFont: yup.string(),
  }),
})

export const useResumeForm = (initialData?: Partial<ResumeData>) => {
  let defaultValues: Partial<ResumeData> = initialResumeData

  if (initialData) {
    defaultValues = { ...defaultValues, ...initialData }
  }

  const form = useForm<ResumeData>({
    resolver: yupResolver(resumeSchema),
    defaultValues,
    mode: 'onChange',
  })

  const educationFields = useFieldArray({
    control: form.control,
    name: 'education',
  })

  const experienceFields = useFieldArray({
    control: form.control,
    name: 'experience',
  })

  const projectFields = useFieldArray({
    control: form.control,
    name: 'project',
  })

  const skillFields = useFieldArray({
    control: form.control,
    name: 'skill',
  })

  const socialProfileFields = useFieldArray({
    control: form.control,
    name: 'socialProfile',
  })

  return {
    form,
    educationFields,
    experienceFields,
    projectFields,
    skillFields,
    socialProfileFields,
  }
}
