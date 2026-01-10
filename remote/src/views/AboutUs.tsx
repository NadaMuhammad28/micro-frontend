import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Image from 'next/image';
import Grid from '@mui/material/Grid';

const AboutUs = () => {
  const team = ['Alice', 'Bob', 'Charlie'];

  return (
    <Container
      maxWidth='lg'
      sx={{ py: 8, display: 'flex', flexDirection: 'column', gap: 10 }}
    >
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          px: 4,
          borderRadius: 3,
          background: 'linear-gradient(90deg, #3b82f6, #6366f1)',
          color: 'white',
        }}
      >
        <Typography variant='h2' component='h1' gutterBottom>
          The remote app team
        </Typography>
        <Typography variant='h6'>
          We are a team of passionate developers building modern, scalable web
          applications.
        </Typography>
      </Box>

      {/* Mission Section */}
      <Grid container spacing={4} alignItems='center'>
        <Grid item xs={12} md={6}>
          <Typography variant='h4' gutterBottom>
            Our Mission
          </Typography>
          <Typography>
            Our mission is to deliver high-quality software solutions that
            empower businesses and provide seamless user experiences.
          </Typography>
        </Grid>
        <Grid item xs={12} md={6} sx={{ position: 'relative', height: 300 }}>
          <Image
            src='/images/about-us.avif'
            alt='Mission'
            fill
            style={{ borderRadius: '12px', objectFit: 'cover' }}
          />
        </Grid>
      </Grid>

      {/* Vision Section */}
      <Card sx={{ p: 4 }}>
        <CardContent>
          <Typography variant='h4' gutterBottom>
            Our Vision
          </Typography>
          <Typography paragraph>
            We aim to be at the forefront of technology innovation, constantly
            evolving and adapting to deliver the best solutions for our clients.
          </Typography>
          <Typography paragraph>
            By embracing new tools, frameworks, and best practices, we ensure
            our software is future-proof and impactful.
          </Typography>
        </CardContent>
      </Card>

      {/* Team Section */}
      <Box>
        <Typography variant='h4' gutterBottom textAlign='center'>
          Meet the Team
        </Typography>
        <Grid container spacing={4}>
          {team.map((name) => (
            <Grid item xs={12} sm={6} md={4} key={name}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <Avatar
                  sx={{ width: 100, height: 100, mx: 'auto', mb: 2 }}
                  src={`https://i.pravatar.cc/150?u=${name}`}
                  alt={name}
                />
                <Typography variant='h6'>{name}</Typography>
                <Typography color='text.secondary'>Developer</Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default AboutUs;
