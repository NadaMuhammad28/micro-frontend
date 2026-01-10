import dynamic from 'next/dynamic';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
// Dynamically import the remote AboutUs component
const AboutUsRemote = dynamic(() => import('remoteTeam/AboutUs'), {
  ssr: false, // IMPORTANT: no SSR for remote MF components
  loading: () => (
    <Box textAlign='center' py={10}>
      <CircularProgress />
      <Typography mt={2}>Loading About Us...</Typography>
    </Box>
  ),
});

export default function AboutRemotePage() {
  return (
    <Container maxWidth='lg' sx={{ py: 12 }}>
      <Typography variant='h3' fontWeight={600} textAlign='center' mb={6}>
        About Us (Remote)
      </Typography>

      <AboutUsRemote />
    </Container>
  );
}
