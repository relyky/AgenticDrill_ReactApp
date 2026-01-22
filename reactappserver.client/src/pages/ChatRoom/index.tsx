import { useState } from 'react';
import { styled, Box, Drawer, Button, Container, Typography, Toolbar, IconButton } from '@mui/material';
import ChatView from './ChatView'
// icons
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

const drawerWidth = 240;

// 定義元件接受的外部屬性
interface MainContentProps {
  open?: boolean;
}

// 使用泛型 <MainContentProps> 讓 TS 知道這個 styled 元件有 open 屬性
const MainContent = styled('main', {
  // 避免將 open 屬性轉發到原始 DOM 元素上 (防止 React 警告)
  shouldForwardProp: (prop) => prop !== 'open',
})<MainContentProps>(({ theme, open }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  // 為了效能與型別安全，建議從 theme 中結構出 transitions
  transition: theme.transitions.create(['margin', 'width'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),

  // 預設狀態 (Drawer 關閉)
  marginLeft: `-${drawerWidth}px`,

  // 開啟狀態的樣式覆蓋
  ...(open && {
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginLeft: 0,
  }),
}));

export default function ChatRoom() {
  const [open, setOpen] = useState(false);

  return (
    <Container
      maxWidth="lg"
      sx={{
        display: 'flex', // 關鍵：讓 Drawer 與 Content 橫向排列
        overflow: 'hidden',
        height: 'calc(100vh - 64px)',
      }}
    >
      {/* 1. Drawer 元件 */}
      <Drawer
        variant="persistent"
        anchor="left"
        open={open}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            position: 'relative', // 關鍵：不再相對於 body
            height: '100%',
          },
        }}
        slotProps={{
          root: {
            disablePortal: true
          },
          paper: {
            elevation:1
          }
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={() => setOpen(false)}>
            <ChevronLeftIcon />
          </IconButton>
        </Box>
        <Box sx={{ p: 2 }}>
          <Typography>側邊欄選單</Typography>
        </Box>
      </Drawer>

      {/* 2. 主要內容區塊 */}
      <MainContent open={open}>
        {!open && (
          <IconButton onClick={() => setOpen(true)} sx={{ mb: 2 }}>
            <MenuIcon />
          </IconButton>
        )}

        <ChatView />

      </MainContent>
    </Container>
  );
}