import { useState } from 'react';
import { Button, TextField, Typography, Paper } from '@mui/material';

type Props = {
    onLogin: () => void;
};

export default function Login({ onLogin }: Props) {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = () => {
        if (password === '1234') { // 👈 Statik şifremiz burada
            onLogin();
        } else {
            setError(true);
        }
    };

    return (
        <Paper elevation={3} sx={{ p: 4, maxWidth: 400, mx: 'auto', mt: 10 }}>
            <Typography variant="h5" align="center" gutterBottom>
                🔐 Giriş Yap
            </Typography>
            <TextField
                fullWidth
                type="password"
                label="Şifre"
                variant="outlined"
                value={password}
                onChange={(e) => e.target.value == 'enter' && setPassword(e.target.value)}
                error={error}
                helperText={error ? 'Şifre yanlış!' : ''}
                sx={{ mt: 2 }}
            />
            <Button
                fullWidth
                variant="contained"
                color="secondary"
                onClick={handleSubmit}
                sx={{ mt: 2 }}
            >
                Giriş Yap
            </Button>
        </Paper>
    );
}
