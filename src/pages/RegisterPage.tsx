import type React from "react"
import { useState } from "react"
import {
    Box,
    Button,
    TextField,
    Alert,
    Divider,
    Typography,
    InputAdornment,
    IconButton,
    CircularProgress,
    LinearProgress,
} from "@mui/material"
import { Visibility, VisibilityOff, Email, Lock, Person, Phone, CheckCircle, Cancel } from "@mui/icons-material"
import { useNavigate } from "react-router-dom"
import { Controller } from "react-hook-form"
import { GoogleLogin } from "@react-oauth/google"
import { register, googleLogin } from "../services/authService"
import { useAuth } from "../hooks/useAuth"
import { useRegisterForm, type RegisterFormData } from "../hooks/useAuthForm"
import AuthLayout from "../components/templates/AuthLayout"


const RegisterPage: React.FC = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const navigate = useNavigate()
    const { setUser } = useAuth()

    const {
        handleSubmit,
        control,
        watch,
        formState: { errors, isValid, isDirty },
    } = useRegisterForm()

    const password = watch("password")

    const handleLoginSuccess = async (token: string) => {
        document.cookie = `authToken=${token}`
        await navigate("/dashboard")
    }

    const getPasswordStrength = (password: string) => {
        let strength = 0
        if (password.length >= 8) strength += 25
        if (/[a-z]/.test(password)) strength += 25
        if (/[A-Z]/.test(password)) strength += 25
        if (/\d/.test(password)) strength += 25
        return strength
    }

    const getPasswordStrengthColor = (strength: number) => {
        if (strength < 50) return "error"
        if (strength < 75) return "warning"
        return "success"
    }

    const getPasswordStrengthText = (strength: number) => {
        if (strength < 25) return "Very Weak"
        if (strength < 50) return "Weak"
        if (strength < 75) return "Good"
        return "Strong"
    }

    const onSubmit = async (data: RegisterFormData) => {
        setLoading(true)
        setError(null)
        setSuccess(null)

        try {
            const res = await register({
                username: data.username,
                email: data.email,
                contact: data.contact,
                password: data.password,
            })

            if (res && res.token) {
                setSuccess("Registration successful! Redirecting to dashboard...")
                setUser(res.user)
                setTimeout(() => handleLoginSuccess(res.token), 1500)
            } else if (res && res.success) {
                setSuccess("Registration successful! Please check your email to verify your account.")
                setTimeout(() => navigate("/"), 2000)
            } else {
                let apiError = res?.error || res?.message || "Registration failed. Please try again."
                if (Array.isArray(apiError)) apiError = apiError.join(", ")
                setError(apiError)
            }
        } catch (err) {
            let apiError = err?.error || err?.message || "An error occurred during registration. Please try again."
            if (Array.isArray(apiError)) apiError = apiError.join(", ")
            setError(apiError)
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleSuccess = async (credentialResponse) => {
        setLoading(true)
        setError(null)

        try {
            const res = await googleLogin({ token: credentialResponse.credential })
            if (res && res.token) {
                setSuccess("Registration successful! Redirecting to dashboard...")
                setUser(res.user)
                setTimeout(() => handleLoginSuccess(res.token), 1500)
            } else {
                setError(res?.message || "Google registration failed. Please try again.")
            }
        } catch (err) {
            setError(err?.message || "Google registration failed. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleError = () => {
        setError("Google registration was cancelled or failed. Please try again.")
    }

    const passwordStrength = getPasswordStrength(password || "")

    return (
        <AuthLayout title="Create Account">
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Controller
                    name="username"
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Username"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            error={!!errors.username}
                            helperText={errors.username?.message}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Person color={errors.username ? "error" : "action"} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{ mb: 1 }}
                        />
                    )}
                />

                <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Email Address"
                            type="email"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            error={!!errors.email}
                            helperText={errors.email?.message}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Email color={errors.email ? "error" : "action"} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{ mb: 1 }}
                        />
                    )}
                />

                <Controller
                    name="contact"
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Contact Number"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            error={!!errors.contact}
                            helperText={errors.contact?.message}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Phone color={errors.contact ? "error" : "action"} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{ mb: 1 }}
                        />
                    )}
                />

                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                        <Box>
                            <TextField
                                {...field}
                                label="Password"
                                type={showPassword ? "text" : "password"}
                                variant="outlined"
                                fullWidth
                                margin="normal"
                                error={!!errors.password}
                                helperText={errors.password?.message}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Lock color={errors.password ? "error" : "action"} />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                aria-label="toggle password visibility"
                                                onClick={() => setShowPassword(!showPassword)}
                                                edge="end"
                                            >
                                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            {field.value && (
                                <Box sx={{ mt: 1, mb: 1 }}>
                                    <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
                                        <Typography variant="caption" color="text.secondary" sx={{ mr: 1 }}>
                                            Password Strength:
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color={`${getPasswordStrengthColor(passwordStrength)}.main`}
                                            sx={{ fontWeight: 600 }}
                                        >
                                            {getPasswordStrengthText(passwordStrength)}
                                        </Typography>
                                    </Box>
                                    <LinearProgress
                                        variant="determinate"
                                        value={passwordStrength}
                                        color={getPasswordStrengthColor(passwordStrength)}
                                        sx={{ height: 4, borderRadius: 2 }}
                                    />
                                </Box>
                            )}
                        </Box>
                    )}
                />

                <Controller
                    name="confirmPassword"
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Confirm Password"
                            type={showConfirmPassword ? "text" : "password"}
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            error={!!errors.confirmPassword}
                            helperText={errors.confirmPassword?.message}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        {field.value && password && field.value === password ? (
                                            <CheckCircle color="success" />
                                        ) : field.value && password && field.value !== password ? (
                                            <Cancel color="error" />
                                        ) : (
                                            <Lock color={errors.confirmPassword ? "error" : "action"} />
                                        )}
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle confirm password visibility"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            edge="end"
                                        >
                                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                            sx={{ mb: 1 }}
                        />
                    )}
                />

                {error && (
                    <Alert severity="error" sx={{ mb: 1 }}>
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert severity="success" sx={{ mb: 1 }}>
                        {success}
                    </Alert>
                )}

                <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    size="large"
                    disabled={!isValid || !isDirty || loading}
                    sx={{
                        mt: 2,
                        mb: 1,
                        py: 1.5,
                        fontSize: "1.1rem",
                        fontWeight: 600,
                        borderRadius: 2,
                        textTransform: "none",
                    }}
                >
                    {loading ? (
                        <>
                            <CircularProgress size={20} sx={{ mr: 1 }} />
                            Creating Account...
                        </>
                    ) : (
                        "Create Account"
                    )}
                </Button>
            </form>

            <Divider sx={{ my: 3 }}>
                <Typography variant="body2" color="text.secondary">
                    OR
                </Typography>
            </Divider>

            <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
                <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    useOneTap={false}
                    theme="outline"
                    size="large"
                    width="100%"
                />
            </Box>

            <Box sx={{ textAlign: "center" }}>
                <Typography variant="body2" color="text.secondary">
                    Already have an account?{" "}
                    <Button
                        variant="text"
                        onClick={() => navigate("/")}
                        sx={{
                            textTransform: "none",
                            fontWeight: 600,
                            color: "#1976d2",
                        }}
                    >
                        Sign In
                    </Button>
                </Typography>
            </Box>
        </AuthLayout>
    )
}

export default RegisterPage
