import { useState, useEffect } from 'react';
import { Box, Switch, Tooltip, Button } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import TodoApp from './companents/TodoApp';
import Login from './companents/Login';
import MusicPlayer from './companents/MusicPlayer';

type Props = {
  toggleTheme: () => void;
  currentMode: 'light' | 'dark';
};


export default function App({ toggleTheme, currentMode }: Props) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 🧠 Giriş durumu session'dan kontrol edilsin
  useEffect(() => {
    const stored = sessionStorage.getItem('loggedIn');
    if (stored === 'true') {
      setIsLoggedIn(true);
    }
  }, []);
  useEffect(() => {
    if ('Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }
  }, []);


  // ✅ Giriş fonksiyonu: hem state'i hem sessionStorage'ı günceller
  const handleLogin = () => {
    sessionStorage.setItem('loggedIn', 'true');
    setIsLoggedIn(true);
  };

  // 🚪 Çıkış fonksiyonu
  const handleLogout = () => {
    sessionStorage.removeItem('loggedIn');
    setIsLoggedIn(false);
  };

  return isLoggedIn ? (
    <Box sx={{ padding: '1rem' }}>
      {/* Tema ve çıkış */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2
        }}
      >
        <Tooltip title={currentMode === 'dark' ? 'Aydınlık Mod' : 'Karanlık Mod'}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {currentMode === 'dark' ? <DarkModeIcon /> : <LightModeIcon />}
            <Switch
              checked={currentMode === 'dark'}
              onChange={toggleTheme}
              color="secondary"
            />
          </Box>
        </Tooltip>

        {/* Çıkış Butonu */}
        <Button variant="outlined" color="error" onClick={handleLogout}>
          Çıkış Yap
        </Button>
      </Box>

      <TodoApp />
      <MusicPlayer />
    </Box>
  ) : (
    <Login onLogin={handleLogin} />
  );
}
