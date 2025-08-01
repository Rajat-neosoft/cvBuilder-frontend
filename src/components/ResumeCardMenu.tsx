import React from "react"
import {
    IconButton,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button,
} from "@mui/material"
import { MoreVert, Edit, Download, Delete, Visibility } from "@mui/icons-material"
import type { ResumeData } from "../types/resume"

interface ResumeCardMenuProps {
    resume: ResumeData
    onEdit: (resumeId: string) => void
    onDownload: (resume: ResumeData) => void
    onDelete: (resumeId: string) => void
    onPreview: (resume: ResumeData) => void
}

const ResumeCardMenu: React.FC<ResumeCardMenuProps> = ({ resume, onEdit, onDownload, onDelete, onPreview }) => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null)
    const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false)
    const open = Boolean(anchorEl)

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        event.stopPropagation()
        setAnchorEl(event.currentTarget)
    }

    const handleClose = (event?: React.MouseEvent) => {
        if (event) {
            event.stopPropagation()
        }
        setAnchorEl(null)
    }

    const handleEdit = (event: React.MouseEvent) => {
        event.stopPropagation()
        onEdit(resume._id)
        handleClose()
    }

    const handleDownload = (event: React.MouseEvent) => {
        event.stopPropagation()
        onDownload(resume)
        handleClose()
    }

    const handlePreview = (event: React.MouseEvent) => {
        event.stopPropagation()
        onPreview(resume)
        handleClose()
    }

    const handleDeleteClick = (event: React.MouseEvent) => {
        event.stopPropagation()
        setDeleteDialogOpen(true)
        handleClose()
    }

    const handleDeleteConfirm = () => {
        onDelete(resume._id)
        setDeleteDialogOpen(false)
    }

    const handleDeleteCancel = () => {
        setDeleteDialogOpen(false)
    }

    return (
        <>
            <IconButton
                aria-label="more"
                id={`resume-menu-button-${resume._id}`}
                aria-controls={open ? `resume-menu-${resume._id}` : undefined}
                aria-expanded={open ? "true" : undefined}
                aria-haspopup="true"
                onClick={handleClick}
                sx={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    bgcolor: "rgba(255, 255, 255, 0.9)",
                    "&:hover": {
                        bgcolor: "rgba(255, 255, 255, 1)",
                    },
                }}
            >
                <MoreVert />
            </IconButton>

            <Menu
                id={`resume-menu-${resume._id}`}
                MenuListProps={{
                    "aria-labelledby": `resume-menu-button-${resume._id}`,
                }}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                transformOrigin={{ horizontal: "right", vertical: "top" }}
                anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
                <MenuItem onClick={handlePreview}>
                    <ListItemIcon>
                        <Visibility fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Preview</ListItemText>
                </MenuItem>

                <MenuItem onClick={handleEdit}>
                    <ListItemIcon>
                        <Edit fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Edit</ListItemText>
                </MenuItem>

                <MenuItem onClick={handleDownload}>
                    <ListItemIcon>
                        <Download fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Download</ListItemText>
                </MenuItem>

                <MenuItem onClick={handleDeleteClick} sx={{ color: "error.main" }}>
                    <ListItemIcon>
                        <Delete fontSize="small" color="error" />
                    </ListItemIcon>
                    <ListItemText>Delete</ListItemText>
                </MenuItem>
            </Menu>

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={deleteDialogOpen}
                onClose={handleDeleteCancel}
                aria-labelledby="delete-dialog-title"
                aria-describedby="delete-dialog-description"
            >
                <DialogTitle id="delete-dialog-title">Delete Resume</DialogTitle>
                <DialogContent>
                    <DialogContentText id="delete-dialog-description">
                        Are you sure you want to delete "{resume.resumeName}"? This action cannot be undone.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDeleteCancel} color="primary">
                        Cancel
                    </Button>
                    <Button onClick={handleDeleteConfirm} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default ResumeCardMenu
