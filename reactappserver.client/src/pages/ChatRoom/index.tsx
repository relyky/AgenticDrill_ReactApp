import { useState } from 'react';
import { styled, Box, Drawer, Button, Container, Typography, Toolbar, IconButton } from '@mui/material';
import { useAtomValue } from 'jotai';
import { chatRoomAtom } from './atom'
import ChatView from './ChatView'
import ChatCreateView from './ChatCreateView'
import SettingsView from './SettingsView'
import Sidebar from './Sidebar'
// icons
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

const drawerWidth = 240;

export default function ChatRoom() {
  const { mode } = useAtomValue(chatRoomAtom);
  const [open, setOpen] = useState(true);

  return (
    <Container
      maxWidth="lg"
      sx={{
        display: 'flex', // 關鍵：讓 Drawer 與 Content 橫向排列
        overflow: 'hidden',
        height: 'calc(100vh - 64px)',
      }}
    >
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
        <Box sx={{ p: 2, display: 'flex', alignItems:'center', justifyContent: 'space-around' }}>
          <Typography variant='subtitle2'>線上會話清單</Typography>
          <IconButton onClick={() => setOpen(false)}>
            <ChevronLeftIcon />
          </IconButton>
        </Box>
        <Sidebar />
      </Drawer>

      <Article open={open}>
        {!open && (
          <IconButton onClick={() => setOpen(true)} sx={{ mb: 2 }}>
            <MenuIcon />
          </IconButton>
        )}

        {mode === 'Chatting' && <ChatView />}
        {mode === 'Create' && <ChatCreateView />}
        {mode === 'Settings' && <SettingsView /> }

      </Article>
    </Container>
  );
}

//=====================================

interface ArticleProps {
  open?: boolean;
}

/**
 * 使用泛型 <ArticleProps> 讓 TS 知道這個 styled 元件有 open 屬性
 */
const Article = styled('article', {
  // 避免將 open 屬性轉發到原始 DOM 元素上 (防止 React 警告)
  shouldForwardProp: (prop) => prop !== 'open',
})<ArticleProps>(({ theme, open }) => ({
  flexGrow: 1,
  padding: theme.spacing(2),
  overflow: 'auto',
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
