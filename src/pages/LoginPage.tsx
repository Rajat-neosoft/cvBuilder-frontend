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
} from "@mui/material"
import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material"
import { useNavigate } from "react-router-dom"
import { Controller } from "react-hook-form"
import { GoogleLogin } from "@react-oauth/google"
import { login, googleLogin } from "../services/authService"
import { useAuth } from "../hooks/useAuth"
import AuthLayout from "../components/templates/AuthLayout"
import { useLoginForm, type LoginFormData } from "../hooks/useAuthForm"


const LoginPage: React.FC = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()
    const { setUser } = useAuth()

    const {
        handleSubmit,
        control,
        formState: { errors, isValid, isDirty },
    } = useLoginForm()

    const handleLoginSuccess = async (token: string) => {
        document.cookie = `authToken=${token}`
        await navigate("/dashboard")
    }

    const onSubmit = async (data: LoginFormData) => {
        setLoading(true)
        setError(null)

        try {
            const res = await login({
                emailOrUsername: data.emailOrUsername,
                password: data.password,
            })

            if (res && res.token) {
                setUser(res.user)
                await handleLoginSuccess(res.token)
            } else {
                setError(res?.message || "Login failed. Please check your credentials.")
            }
        } catch (err) {
            setError(err?.message || "An error occurred during login. Please try again.")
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
                setUser(res.user)
                await handleLoginSuccess(res.token)
            } else {
                setError(res?.message || "Google login failed. Please try again.")
            }
        } catch (err) {
            setError(err?.message || "Google login failed. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleError = () => {
        setError("Google login was cancelled or failed. Please try again.")
    }

    return (
        <AuthLayout title="Login">
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Controller
                    name="emailOrUsername"
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Email or Username"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            error={!!errors.emailOrUsername}
                            helperText={errors.emailOrUsername?.message}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Email color={errors.emailOrUsername ? "error" : "action"} />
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
                            sx={{ mb: 1 }}
                        />
                    )}
                />

                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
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
                        mb: 2,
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
                            Signing in...
                        </>
                    ) : (
                        "Sign In"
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
                    Don't have an account?{" "}
                    <Button
                        variant="text"
                        onClick={() => navigate("/register")}
                        sx={{
                            textTransform: "none",
                            fontWeight: 600,
                            color: "#1976d2",
                        }}
                    >
                        Create Account
                    </Button>
                </Typography>
            </Box>
        </AuthLayout>
    )
}

export default LoginPage
