import { Container, Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router';

export default function Home() {
  return (
    <Container maxWidth="md" sx={{ mt: 8, textAlign: 'center' }}>
      <Typography variant="h2" component="h1" gutterBottom color='secondary' >
        歡迎使用 React App
      </Typography>
      <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>
        這是使用 React Router v7 Data Mode 建立的應用程式
      </Typography>
      <Box>
        <Button
          component={Link}
          to="/weather"
          variant="contained"
          size="large"
        >
          查看天氣預報
        </Button>
      </Box>
    </Container>
  );
}
