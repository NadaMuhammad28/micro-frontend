import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
const FEATURES = [
  {
    title: 'Independent Deployments',
    description:
      'Each remote ships and deploys independently without rebuilding the host.',
  },
  {
    title: 'Runtime Composition',
    description:
      'Modules are loaded dynamically at runtime instead of build-time bundling.',
  },
  {
    title: 'Team Scalability',
    description:
      'Ideal for large teams, domain-driven frontends, and long-lived platforms.',
  },
];

export const WhyMfSection = () => {
  return (
    <Box component='section' id='mf' py={12}>
      <Container maxWidth='lg'>
        <Typography variant='h4' textAlign='center' mb={6} fontWeight={600}>
          Why Module Federation?
        </Typography>

        <Grid container spacing={4}>
          {FEATURES.map((feature) => (
            <Grid item xs={12} md={4} key={feature.title}>
              <Card
                sx={{
                  height: '100%',
                  transition: '0.3s',
                  '&:hover': { boxShadow: 6 },
                }}
              >
                <CardContent>
                  <Typography variant='h6' fontWeight={600} mb={1}>
                    {feature.title}
                  </Typography>
                  <Typography color='text.secondary'>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
