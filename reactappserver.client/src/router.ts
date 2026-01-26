import { createBrowserRouter } from 'react-router';
import MainLayout from './layout/MainLayout';
import Home from './pages/home';
import Weather from './pages/Weather';
import WeatherSse from './pages/WeatherSse'
import ChatRoom from './pages/ChatRoom';
import AdkRoom from './pages/AdkRoom';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'adkrun',
        Component: AdkRoom,
      },
      {
        path: 'chat',
        Component: ChatRoom,
      },
      {
        path: 'weather',
        Component: Weather,
      },
      {
        path: 'weathersse',
        Component: WeatherSse,
      },
    ],
  },
]);
