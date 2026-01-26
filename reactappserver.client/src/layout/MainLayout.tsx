import { AppBar, Toolbar, Typography, Button, Box, IconButton } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { useColorScheme } from '@mui/material/styles';
import { Outlet, NavLink } from 'react-router';

export default function MainLayout() {
  const { mode, setMode } = useColorScheme();

  const toggleColorMode = () => {
    setMode(mode === 'light' ? 'dark' : 'light');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            React App
          </Typography>
          <Button
            color="inherit"
            component={NavLink}
            to="/"
            sx={{
              '&.active': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            首頁
          </Button>
          <Button
            color="inherit"
            component={NavLink}
            to="/adkrun"
            sx={{
              '&.active': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            AI提問
          </Button>
          <Button
            color="inherit"
            component={NavLink}
            to="/chat"
            sx={{
              '&.active': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            AI聊天室
          </Button>
          <Button
            color="inherit"
            component={NavLink}
            to="/weather"
            sx={{
              '&.active': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            天氣預報
          </Button>
          <Button
            color="inherit"
            component={NavLink}
            to="/weathersse"
            sx={{
              '&.active': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            天氣預報SSE
          </Button>
          <IconButton
            color="inherit"
            onClick={toggleColorMode}
            aria-label="切換主題模式"
            sx={{ ml: 1 }}
          >
            {mode === 'light' ? <Brightness4 /> : <Brightness7 />}
          </IconButton>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
