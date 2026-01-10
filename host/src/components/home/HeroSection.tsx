import Image from 'next/image';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Fade from '@mui/material/Fade';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const HeroSection = () => {
  return (
    <Box
      component='section'
      sx={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container maxWidth='md'>
        <Fade in timeout={800}>
          <Stack spacing={4} alignItems='center' textAlign='center'>
            <Image
              src='/images/logo.avif'
              alt='Next.js'
              width={160}
              height={40}
              priority
            />

            <Typography variant='h2' fontWeight={700}>
              Scalable Frontends
              <Box component='span' color='primary.main' display='block'>
                with Module Federation
              </Box>
            </Typography>

            <Typography variant='h6' color='text.secondary'>
              This host application composes independent Next.js apps at
              runtime, enabling true microfrontend architecture.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant='contained'
                size='large'
                endIcon={<ArrowForwardIcon />}
                href='/remote/About'
              >
                Open Remote App
              </Button>

              <Button variant='outlined' size='large' href='#mf'>
                Learn More
              </Button>
            </Stack>
          </Stack>
        </Fade>
      </Container>
    </Box>
  );
};
