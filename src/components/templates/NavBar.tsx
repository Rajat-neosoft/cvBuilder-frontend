import type React from "react"
import { useState } from "react"
import {
    AppBar,
    Toolbar,
    Typography,
    Avatar,
    Menu,
    MenuItem,
    Box,
    IconButton,
    Button,
    Divider,
    ListItemIcon,
    ListItemText,
    alpha,
    useTheme,
    useMediaQuery,
    Drawer,
    List,
    ListItem,
    ListItemButton,
} from "@mui/material"
import {
    Dashboard,
    Description,
    Settings,
    Logout,
    Help,
    Person,
    Menu as MenuIcon,
    Close,
    Add,
    Folder,
} from "@mui/icons-material"
import { useAuth } from "../../hooks/useAuth"
import { useNavigate, useLocation } from "react-router-dom"

interface NavbarProps {
    user: {
        name: string
        email?: string
        avatarUrl?: string
    }
}

const Navbar: React.FC<NavbarProps> = ({ user }) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
    const [notificationAnchor, setNotificationAnchor] = useState<null | HTMLElement>(null)

    const open = Boolean(anchorEl)
    const notificationOpen = Boolean(notificationAnchor)
    const { logout } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("md"))

    const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget)
    }

    const handleClose = () => {
        setAnchorEl(null)
    }

    const handleNotificationClose = () => {
        setNotificationAnchor(null)
    }

    const handleLogout = () => {
        handleClose()
        logout()
    }

    const handleNavigation = (path: string) => {
        navigate(path)
        handleClose()
        setMobileDrawerOpen(false)
    }

    const navigationItems = [
        { label: "Dashboard", path: "/dashboard", icon: <Dashboard /> },
        { label: "My Resumes", path: "/my-resumes", icon: <Folder /> },
        { label: "Create Resume", path: "/editor", icon: <Add /> },
    ]

    const userMenuItems = [
        { label: "Profile", icon: <Person />, },
        { label: "Settings", icon: <Settings />, },
        { label: "Help & Support", icon: <Help />, },
    ]

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2)
    }

    const isActivePath = (path: string) => {
        return location.pathname === path
    }

    const MobileDrawer = () => (
        <Drawer
            anchor="left"
            open={mobileDrawerOpen}
            onClose={() => setMobileDrawerOpen(false)}
            sx={{
                "& .MuiDrawer-paper": {
                    width: 280,
                    bgcolor: "#f8f9fa",
                },
            }}
        >
            <Box sx={{ p: 2, borderBottom: "1px solid #e0e0e0" }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: "#1976d2" }}>
                        Resume Builder
                    </Typography>
                    <IconButton onClick={() => setMobileDrawerOpen(false)}>
                        <Close />
                    </IconButton>
                </Box>
            </Box>

            <List sx={{ px: 1, py: 2 }}>
                {navigationItems.map((item) => (
                    <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
                        <ListItemButton
                            onClick={() => handleNavigation(item.path)}
                            sx={{
                                borderRadius: 2,
                                bgcolor: isActivePath(item.path) ? alpha("#1976d2", 0.1) : "transparent",
                                color: isActivePath(item.path) ? "#1976d2" : "#666",
                                "&:hover": {
                                    bgcolor: alpha("#1976d2", 0.05),
                                },
                            }}
                        >
                            <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>

            <Divider sx={{ mx: 2 }} />

            <Box sx={{ p: 2, mt: "auto" }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Avatar
                        src={user.avatarUrl}
                        sx={{
                            width: 40,
                            height: 40,
                            mr: 2,
                            bgcolor: "#1976d2",
                            fontSize: "0.9rem",
                            fontWeight: 600,
                        }}
                    >
                        {!user.avatarUrl && getInitials(user.name)}
                    </Avatar>
                    <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {user.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {user.email}
                        </Typography>
                    </Box>
                </Box>
                <Button
                    fullWidth
                    variant="outlined"
                    color="error"
                    startIcon={<Logout />}
                    onClick={handleLogout}
                    sx={{ textTransform: "none" }}
                >
                    Logout
                </Button>
            </Box>
        </Drawer>
    )

    return (
        <>
            <AppBar
                position="fixed"
                elevation={0}
                sx={{
                    bgcolor: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(10px)",
                    borderBottom: "1px solid #e0e0e0",
                    color: "#333",
                }}
            >
                <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
                    {/* Mobile Menu Button */}
                    {isMobile && (
                        <IconButton edge="start" onClick={() => setMobileDrawerOpen(true)} sx={{ mr: 2, color: "#666" }}>
                            <MenuIcon />
                        </IconButton>
                    )}

                    {/* Logo */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            cursor: "pointer",
                            mr: 4,
                        }}
                        onClick={() => navigate("/dashboard")}
                    >
                        <Box
                            sx={{
                                width: 40,
                                height: 40,
                                borderRadius: 2,
                                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mr: 2,
                            }}
                        >
                            <Description sx={{ color: "white", fontSize: 20 }} />
                        </Box>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                backgroundClip: "text",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                display: { xs: "none", sm: "block" },
                            }}
                        >
                            Resume Builder
                        </Typography>
                    </Box>

                    {/* Desktop Navigation */}
                    {!isMobile && (
                        <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
                            {navigationItems.map((item) => (
                                <Button
                                    key={item.path}
                                    startIcon={item.icon}
                                    onClick={() => handleNavigation(item.path)}
                                    sx={{
                                        mr: 1,
                                        textTransform: "none",
                                        fontWeight: 500,
                                        color: isActivePath(item.path) ? "#1976d2" : "#666",
                                        bgcolor: isActivePath(item.path) ? alpha("#1976d2", 0.1) : "transparent",
                                        "&:hover": {
                                            bgcolor: alpha("#1976d2", 0.05),
                                        },
                                        borderRadius: 2,
                                        px: 2,
                                    }}
                                >
                                    {item.label}
                                </Button>
                            ))}
                        </Box>
                    )}

                    <Box sx={{ flexGrow: 1 }} />

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                cursor: "pointer",
                                p: 1,
                                borderRadius: 2,
                                transition: "background-color 0.2s",
                                "&:hover": {
                                    bgcolor: alpha("#1976d2", 0.05),
                                },
                            }}
                            onClick={handleMenuClick}
                        >
                            <Avatar
                                src={user.avatarUrl}
                                sx={{
                                    width: 36,
                                    height: 36,
                                    mr: { xs: 0, sm: 1 },
                                    bgcolor: "#1976d2",
                                    fontSize: "0.9rem",
                                    fontWeight: 600,
                                }}
                            >
                                {!user.avatarUrl && getInitials(user.name)}
                            </Avatar>
                            {!isMobile && (
                                <Box>
                                    <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                                        {user.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1 }}>
                                        {user.email}
                                    </Typography>
                                </Box>
                            )}
                        </Box>
                    </Box>
                </Toolbar>
            </AppBar>
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                PaperProps={{
                    sx: {
                        mt: 1,
                        minWidth: 200,
                        borderRadius: 2,
                        boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                        border: "1px solid #e0e0e0",
                    },
                }}
            >
                <Box sx={{ px: 2, py: 1.5, borderBottom: "1px solid #e0e0e0" }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {user.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {user.email}
                    </Typography>
                </Box>

                {userMenuItems.map((item, index) => (
                    <MenuItem key={index} sx={{ py: 1.5 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
                        <ListItemText primary={item.label} />
                    </MenuItem>
                ))}

                <Divider />

                <MenuItem onClick={handleLogout} sx={{ py: 1.5, color: "error.main" }}>
                    <ListItemIcon sx={{ minWidth: 36, color: "error.main" }}>
                        <Logout />
                    </ListItemIcon>
                    <ListItemText primary="Logout" />
                </MenuItem>
            </Menu>

            <Menu
                anchorEl={notificationAnchor}
                open={notificationOpen}
                onClose={handleNotificationClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                PaperProps={{
                    sx: {
                        mt: 1,
                        width: 320,
                        maxHeight: 400,
                        borderRadius: 2,
                        boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                        border: "1px solid #e0e0e0",
                    },
                }}
            >
                <Box sx={{ px: 2, py: 1.5, borderBottom: "1px solid #e0e0e0" }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        Notifications
                    </Typography>
                </Box>

                <Box sx={{ maxHeight: 300, overflow: "auto" }}>
                    {[
                        { title: "Resume Downloaded", message: "Your Modern template resume was downloaded", time: "2 min ago" },
                        { title: "Profile Updated", message: "Your profile information has been updated", time: "1 hour ago" },
                        { title: "New Template Available", message: "Check out our new Creative template", time: "2 hours ago" },
                    ].map((notification, index) => (
                        <MenuItem key={index} sx={{ py: 2, alignItems: "flex-start" }}>
                            <Box>
                                <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                                    {notification.title}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>
                                    {notification.message}
                                </Typography>
                                <Typography variant="caption" color="primary.main">
                                    {notification.time}
                                </Typography>
                            </Box>
                        </MenuItem>
                    ))}
                </Box>

                <Divider />
                <MenuItem sx={{ justifyContent: "center", py: 1.5 }}>
                    <Typography variant="body2" color="primary.main" sx={{ fontWeight: 600 }}>
                        View All Notifications
                    </Typography>
                </MenuItem>
            </Menu>

            <MobileDrawer />

            <Toolbar />
        </>
    )
}

export default Navbar
