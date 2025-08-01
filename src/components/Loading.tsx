import type React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const Loading: React.FC = () => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            textAlign="center"
        >
            <CircularProgress size={50} thickness={4} />
            <Typography variant="h6" mt={2}>
                Loading...
            </Typography>
        </Box>
    );
};
export default Loading
