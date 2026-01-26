import { useState } from 'react';
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Box,
  Button,
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { Observable, finalize, map, scan } from 'rxjs';

interface Forecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

// 解析 IAsyncEnumerable 串流的 chunked JSON 陣列格式
// 1. 以"["開頭為第1個封包：[{"date":...}
// 2. 以","開頭且以"]"結尾為最後一個封包：,{"date":...}]
// 3. 以","開頭為第2..n個封包：,{"date":...}
function parseDecodedValue(decodedValue: string): Forecast {
  let jsonStr = decodedValue.trim();

  // 移除開頭的 [ 或 ,
  if (jsonStr.startsWith('[') ) {
    jsonStr = jsonStr.slice(1);
  } else if (jsonStr.startsWith(',')) {
    jsonStr = jsonStr.slice(1);
  }

  // 移除結尾的 ]
  if (jsonStr.endsWith(']')) {
    jsonStr = jsonStr.slice(0, -1);
  }

  return JSON.parse(jsonStr.trim());
}

// 將 ReadableStream 轉換為 Observable
const fromReadableStream = <T,>(stream: ReadableStream<T>): Observable<T> => {
  return new Observable((subscriber) => {
    const reader = stream.getReader();

    const read = async () => {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            subscriber.complete();
            break;
          }
          subscriber.next(value);
        }
      } catch (err) {
        subscriber.error(err);
      }
    };

    read();

    return () => reader.cancel();
  });
};

export default function WeatherSse() {
  const [forecasts, setForecasts] = useState<Forecast[]>([]);
  const [loading, setLoading] = useState(false);

  const startSse = () => {
    setForecasts([]);
    setLoading(true);

    fetch('/api/Weather/QueryForecastSSE', { method: 'POST' })
      .then((response) => {
        const decoder = new TextDecoder();

        fromReadableStream(response.body!)
          .pipe(
            map((chunk) => decoder.decode(chunk, { stream: true })),
            map(parseDecodedValue),
            scan<Forecast, Forecast[]>((acc, forecast) => [...acc, forecast], []),
            finalize(() => setLoading(false))
          )
          .subscribe(setForecasts);
      });
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Weather SSE
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        使用 Server-Sent Events 逐筆串流天氣資料
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Button
          variant="contained"
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <PlayArrowIcon />}
          onClick={startSse}
          disabled={loading}
        >
          {loading ? '串流中...' : '取得天氣資料'}
        </Button>
      </Box>

      <TableContainer component={Paper}>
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
      </TableContainer>
    </Container>
  );
}
