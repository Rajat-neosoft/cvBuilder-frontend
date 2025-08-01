import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

const loginSchema = yup.object({
    emailOrUsername: yup.string().required("Email or username is required").min(3, "Must be at least 3 characters"),
    password: yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
})

const registerSchema = yup.object({
    username: yup
        .string()
        .required("Username is required")
        .min(3, "Username must be at least 3 characters")
        .max(20, "Username must be less than 20 characters")
        .matches(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
    email: yup.string().required("Email is required").email("Please enter a valid email address"),
    contact: yup
        .string()
        .required("Contact number is required")
        .matches(/^[+]?[\d\s\-()]+$/, "Please enter a valid contact number")
        .min(10, "Contact number must be at least 10 digits"),
    password: yup
        .string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters")
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            "Password must contain at least one uppercase letter, one lowercase letter, and one number",
        ),
    confirmPassword: yup
        .string()
        .required("Please confirm your password")
        .oneOf([yup.ref("password")], "Passwords must match"),
})

export interface LoginFormData {
    emailOrUsername: string
    password: string
}

export interface RegisterFormData {
    username: string
    email: string
    contact: string
    password: string
    confirmPassword: string
}

export const useLoginForm = () => {
    return useForm<LoginFormData>({
        resolver: yupResolver(loginSchema),
        mode: "onChange",
        defaultValues: {
            emailOrUsername: "",
            password: "",
        },
    })
}

export const useRegisterForm = () => {
    return useForm<RegisterFormData>({
        resolver: yupResolver(registerSchema),
        mode: "onChange",
        defaultValues: {
            username: "",
            email: "",
            contact: "",
            password: "",
            confirmPassword: "",
        },
    })
}
