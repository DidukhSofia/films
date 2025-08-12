// 'use client';
// import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import type { LoginData } from '../../api/user/loginUser';
// import { loginUser } from '../../api/user/loginUser';
// import type { LoginResponse } from '../../api/user/loginUser';


// export const LoginForm: React.FC = () => {
//   const router = useRouter();

//   const [form, setForm] = useState<LoginData>({ email: '', password: '' });
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setLoading(true);

//     try {
//       const response: LoginResponse = await loginUser(form);

//       if (
//         response.status === 0 &&
//         response.error.fields &&
//         (response.error.fields.email === 'AUTHENTICATION_FAILED' ||
//           response.error.fields.password === 'AUTHENTICATION_FAILED')
//       ) {
//         setError('Користувача з таким email або паролем не існує');
//         return;
//       }

//       if (response.status === 1 && response.token) {
//         const expires = new Date();
//         expires.setDate(expires.getDate() + 7);
//         document.cookie = `token=${response.token}; expires=${expires.toUTCString()}; path=/; Secure; SameSite=Strict`;

//         router.push('/dashboard');
//         return;
//       }

//       setError('Невідома помилка');
//     } catch {
//       setError('Помилка мережі або сервера');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: 'auto' }}>
//       <h2>Login</h2>
//       <input
//         type="email"
//         name="email"
//         value={form.email}
//         onChange={handleChange}
//         placeholder="Email"
//         required
//         style={{ display: 'block', marginBottom: 10, width: '100%' }}
//       />
//       <input
//         type="password"
//         name="password"
//         value={form.password}
//         onChange={handleChange}
//         placeholder="Password"
//         required
//         style={{ display: 'block', marginBottom: 10, width: '100%' }}
//       />
//       <button type="submit" disabled={loading} style={{ width: '100%' }}>
//         {loading ? 'Logging in...' : 'Login'}
//       </button>
//       {error && <p style={{ color: 'red', marginTop: 10 }}>{error}</p>}
//     </form>
//   );
// };



'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { LoginData, LoginResponse } from '../../api/user/loginUser';
import { loginUser } from '../../api/user/loginUser';
import Link from 'next/link';

import {
  TextField,
  Button,
  Typography,
  Box,
  CircularProgress,
} from '@mui/material';

const LoginForm: React.FC = () => {
  const router = useRouter();

  const [form, setForm] = useState<LoginData>({ email: '', password: '' });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response: LoginResponse = await loginUser(form);

      if (
        response.status === 0 &&
        response.error.fields &&
        (response.error.fields.email === 'AUTHENTICATION_FAILED' ||
          response.error.fields.password === 'AUTHENTICATION_FAILED')
      ) {
        setError('Користувача з таким email або паролем не існує');
        return;
      }

      if (response.status === 1 && response.token) {
        const expires = new Date();
        expires.setDate(expires.getDate() + 7);
        document.cookie = `token=${response.token}; expires=${expires.toUTCString()}; path=/; Secure; SameSite=Strict`;

        router.push('/dashboard');
        return;
      }

      setError('Невідома помилка');
    } catch {
      setError('Помилка мережі або сервера');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 2 }}
      noValidate
      autoComplete="off"
    >
      <Typography variant="h5" component="h2" gutterBottom>
        Вхід
      </Typography>

      <TextField
        label="Email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />

      <TextField
        label="Пароль"
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />

      {error && (
        <Typography color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}

      <Button
        type="submit"
        variant="contained"
        color="primary"
        fullWidth
        sx={{ mt: 3 }}
        disabled={loading}
        startIcon={loading ? <CircularProgress size={20} /> : null}
      >
        {loading ? 'Вхід...' : 'Увійти'}
      </Button>
      <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
        Ще немає акаунту?{' '}
        <Link href="/sign-up" style={{ color: '#1976d2', cursor: 'pointer', textDecoration: 'underline' }}>
          Зареєструватися
        </Link>
      </Typography>
    </Box>
  );
};

export default LoginForm;
