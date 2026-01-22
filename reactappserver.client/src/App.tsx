/**
 * 設定 UI theme 資源與其他全域組態。
 */
import { RouterProvider } from 'react-router';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from '@mui/material'
import { zhTW } from '@mui/material/locale'
import { router } from './router';

/**
 * 自訂 Theme。之後可使用 useColorScheme() 指令切換 theme mode。* 
 */
const customTheme = createTheme(
  {
    typography: {
      htmlFontSize: 12, // default: 16px;
    },
    colorSchemes: { light: true, dark: true }, // 啟用 light 與 dark 模式
    cssVariables: {
      colorSchemeSelector: 'class' // 使用 class 作為色彩方案選擇器
    },
    palette: {
      primary: { main: '#780266' }, // '#BF4690'
      secondary: { main: '#E7C056', contrastText: '#FFFFF0' }, // 象牙白  '#E7C058' #CA87B0
      background: {
        paper: '#fafafa',
        default: '#fff'
      },
      mode: 'light',
    },
  },
  zhTW // 使用中文語系
);

function App() {
  return (
    <ThemeProvider theme={customTheme} defaultMode='light' >
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
export default App;
