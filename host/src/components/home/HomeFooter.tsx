import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
export const HomeFooter = () => {
  return (
    <Box py={4} textAlign='center'>
      <Typography variant='body2' color='text.secondary'>
        Built with Next.js, MUI, and Module Federation
      </Typography>
    </Box>
  );
};
