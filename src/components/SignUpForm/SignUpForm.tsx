// 'use client';
// import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { createUser } from '../../api/user/createUser';
// import type { CreateUserData } from '../../api/user/createUser';
// import type { CreateUserResponse } from '../../api/user/createUser';


// const SignUpForm: React.FC = () => {
//   const router = useRouter();

//   const [form, setForm] = useState<CreateUserData>({
//     email: '',
//     name: '',
//     password: '',
//     confirmPassword: '',
//   });

//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);

//     if (form.password !== form.confirmPassword) {
//       setError('Паролі не співпадають');
//       return;
//     }

//     setLoading(true);

//     try {
//       const response: CreateUserResponse = await createUser(form);

//       if (response.status === 0 && response.error.code === 'EMAIL_NOT_UNIQUE') {
//         setError('Користувач з таким email вже існує');
//       } else if (response.status === 1 && response.token) {
//         const expires = new Date();
//         expires.setDate(expires.getDate() + 7);
//         document.cookie = `token=${response.token}; expires=${expires.toUTCString()}; path=/; Secure; SameSite=Strict`;

//         router.push('/dashboard');
//       } else {
//         setError('Невідома помилка');
//       }
//     } catch {
//       setError('Помилка мережі або сервера');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: 'auto' }}>
//       <h2>Створити користувача</h2>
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
//         type="text"
//         name="name"
//         value={form.name}
//         onChange={handleChange}
//         placeholder="Повне ім'я"
//         required
//         style={{ display: 'block', marginBottom: 10, width: '100%' }}
//       />
//       <input
//         type="password"
//         name="password"
//         value={form.password}
//         onChange={handleChange}
//         placeholder="Пароль"
//         required
//         style={{ display: 'block', marginBottom: 10, width: '100%' }}
//       />
//       <input
//         type="password"
//         name="confirmPassword"
//         value={form.confirmPassword}
//         onChange={handleChange}
//         placeholder="Підтвердження пароля"
//         required
//         style={{ display: 'block', marginBottom: 10, width: '100%' }}
//       />
//       <button type="submit" disabled={loading} style={{ width: '100%' }}>
//         {loading ? 'Створюємо...' : 'Створити користувача'}
//       </button>
//       {error && <p style={{ color: 'red', marginTop: 10 }}>{error}</p>}
//     </form>
//   );
// };

// export default SignUpForm;



'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createUser } from '../../api/user/createUser';
import type { CreateUserData, CreateUserResponse } from '../../api/user/createUser';
import Link from 'next/link';

import {
  TextField,
  Button,
  Typography,
  Box,
  CircularProgress,
} from '@mui/material';

const SignUpForm: React.FC = () => {
  const router = useRouter();

  const [form, setForm] = useState<CreateUserData>({
    email: '',
    name: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.password !== form.confirmPassword) {
      setError('Паролі не співпадають');
      return;
    }

    setLoading(true);

    try {
      const response: CreateUserResponse = await createUser(form);

      if (response.status === 0 && response.error.code === 'EMAIL_NOT_UNIQUE') {
        setError('Користувач з таким email вже існує');
      } else if (response.status === 1 && response.token) {
        const expires = new Date();
        expires.setDate(expires.getDate() + 7);
        document.cookie = `token=${response.token}; expires=${expires.toUTCString()}; path=/; Secure; SameSite=Strict`;

        router.push('/dashboard');
      } else {
        setError('Невідома помилка');
      }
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
      sx={{
        maxWidth: 400,
        margin: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        mt: 4,
      }}
    >
      <Typography variant="h5" component="h2" align="center" gutterBottom>
        Створити користувача
      </Typography>

      <TextField
        label="Email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        required
        fullWidth
      />
      <TextField
        label="Повне ім'я"
        name="name"
        value={form.name}
        onChange={handleChange}
        required
        fullWidth
      />
      <TextField
        label="Пароль"
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        required
        fullWidth
      />
      <TextField
        label="Підтвердження пароля"
        name="confirmPassword"
        type="password"
        value={form.confirmPassword}
        onChange={handleChange}
        required
        fullWidth
      />

      {error && (
        <Typography color="error" align="center" variant="body2" sx={{ mt: 1 }}>
          {error}
        </Typography>
      )}

      <Button
        type="submit"
        variant="contained"
        color="primary"
        disabled={loading}
        fullWidth
        sx={{ mt: 2 }}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : 'Створити користувача'}
      </Button>
      <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
        Вже є акаунт?{' '}
        <Link href="/login" style={{ color: '#1976d2', cursor: 'pointer', textDecoration: 'underline' }}>
            Увійти
        </Link>
      </Typography>
    </Box>
  );
};

export default SignUpForm;
