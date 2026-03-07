import React, { useState } from 'react';
import './App.css';
import Login from './pages/Login';
import Scores from './pages/Scores';
import SubmitGameDialog from './components/SubmitGameDialog';
import ChangePassword from './components/ChangePassword';
import { signOut } from 'firebase/auth';
import { auth } from './firebase';
import { AppBar, Toolbar, Typography, Box, Button } from './components/core/';
import { getThemeMode, ThemeMode, setThemeMode } from './utils/themeSettings';
import ThemeToggle from './components/ThemeToggle';

const App: React.FC = () => {
  const [user, setUser] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [changeOpen, setChangeOpen] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(0);

  const [themeModeLocal, setThemeModeLocal] = useState<ThemeMode>(() => getThemeMode());

  const handleThemeToggle = (mode: ThemeMode) => {
    setThemeModeLocal(mode);
    setThemeMode(mode);
  };

  return (
    <div className="app-root" data-theme={themeModeLocal}>
      {user === null ? (
        <Login onLogin={(name) => setUser(name)} />
      ) : (
        <div className="app-root">
          <AppBar position="static" color="primary" sx={{ marginBottom: '16px' }}>
            <Toolbar>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                Korespondenční Mars
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ opacity: 0.9, marginRight: '8px' }}>
                  You: {user}
                </Typography>
                <Button variant="contained" color="secondary" onClick={() => setDialogOpen(true)}>
                  Submit Game
                </Button>
                <ThemeToggle mode={themeModeLocal} onToggle={handleThemeToggle} />
                <Button variant="outlined" color="inherit" onClick={() => setChangeOpen(true)}>
                  Account
                </Button>
                <Button
                  variant="text"
                  color="inherit"
                  onClick={async () => {
                    await signOut(auth);
                    setUser(null);
                  }}
                >
                  Logout
                </Button>
              </Box>
            </Toolbar>
          </AppBar>

          <main style={{ padding: '16px' }}>
            <Scores lastUpdate={lastUpdate} />
          </main>

          {dialogOpen && (
            <SubmitGameDialog
              onClose={() => setDialogOpen(false)}
              onSave={() => {
                setDialogOpen(false);
                setLastUpdate((n) => n + 1);
              }}
            />
          )}
          {changeOpen && <ChangePassword onClose={() => setChangeOpen(false)} />}
        </div>
      )}
    </div>
  );
};

export default App;
