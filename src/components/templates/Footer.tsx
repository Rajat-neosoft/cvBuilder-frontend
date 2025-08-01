import { Box, Container, Typography } from "@mui/material";

export const Footer: React.FC = () => (
    <Box component="footer" sx={{ py: 2, mt: 'auto', textAlign: 'center', bgcolor: 'grey.100' }}>
        <Container maxWidth="md">
            <Typography variant="body2" color="textSecondary">
                © {new Date().getFullYear()} CV Builder. All rights reserved.
            </Typography>
        </Container>
    </Box>
);
