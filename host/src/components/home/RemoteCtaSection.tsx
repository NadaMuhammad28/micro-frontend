import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const RemoteCtaSection = () => {
  return (
    <Box
      component='section'
      py={12}
      sx={{
        backgroundColor: 'grey.900',
        color: 'common.white',
        textAlign: 'center',
      }}
    >
      <Container maxWidth='sm'>
        <Stack spacing={4}>
          <Typography variant='h4' fontWeight={600}>
            See It in Action
          </Typography>

          <Typography color='grey.400'>
            The remote app is built and deployed separately, yet rendered here
            as part of the same user experience.
          </Typography>

          <Button
            size='large'
            variant='contained'
            endIcon={<ArrowForwardIcon />}
            href='/remote/About'
            sx={{
              bgcolor: 'common.white',
              color: 'grey.900',
              '&:hover': { bgcolor: 'grey.200' },
            }}
          >
            Launch Remote App
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};
