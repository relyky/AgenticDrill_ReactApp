import { useEffect, useState } from 'react';
import { Container, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress, Box, Link, Button } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

interface Forecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

export default function Weather() {
  const [forecasts, setForecasts] = useState<Forecast[]>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    populateWeatherData();
  }, []);

  const contents = forecasts === undefined
    ? <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
      <Box sx={{ textAlign: 'center' }}>
        <CircularProgress sx={{ mb: 2 }} />
        <Typography variant="body2" color="text.secondary">
          Loading... Please refresh once the ASP.NET backend has started.
          See <Link href="https://aka.ms/jspsintegrationreact" target="_blank" rel="noopener">
            https://aka.ms/jspsintegrationreact
          </Link> for more details.
        </Typography>
      </Box>
    </Box>
    : <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="weather forecast table">
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell align="right">Temp. (C)</TableCell>
            <TableCell align="right">Temp. (F)</TableCell>
            <TableCell>Summary</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {forecasts.map((forecast) => (
            <TableRow
              key={forecast.date}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {forecast.date}
              </TableCell>
              <TableCell align="right">{forecast.temperatureC}</TableCell>
              <TableCell align="right">{forecast.temperatureF}</TableCell>
              <TableCell>{forecast.summary}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Weather forecast
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        This component demonstrates fetching data from the server.
      </Typography>
      <Box sx={{ mb: 3 }}>
        <Button
          variant="contained"
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <RefreshIcon />}
          onClick={populateWeatherData}
          disabled={loading}
        >
          {loading ? '載入中...' : '刷新'}
        </Button>
      </Box>
      {contents}
    </Container>
  );

  async function populateWeatherData() {
    setLoading(true);
    try {
      const response = await fetch('api/Weather/QueryForecast', {
        method: 'POST',
      });

      if (response.ok) {

        // delay 1 second
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const data = await response.json();
        setForecasts(data);
      }
    } finally {
      setLoading(false);
    }
  }
}
