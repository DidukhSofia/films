// 'use client';
// import React, { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import Button from '@mui/material/Button';
// import { deleteCookie } from '../../utils/deleteCookie';
// import { getCookie } from '../../utils/getCookie';
// import MoviesList from '@/components/MovieList/MovieList';
// import AddMovieForm from '@/components/AddMovieForm/AddMovieForm';

// const Dashboard: React.FC = () => {
//   const router = useRouter();
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = getCookie('token');
//     if (!token) {
//       router.replace('/login');
//     } else {
//       setLoading(false);
//     }
//   }, [router]);

//   const handleLogout = () => {
//     deleteCookie('token');
//     router.push('/login');
//   };

//   if (loading) {
//     return <p>Завантаження...</p>; 
//   }

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Dashboard</h1>
//       <p>Welcome to your dashboard!</p>
//       <Button 
//         variant="contained" 
//         color="primary" 
//         onClick={handleLogout} 
//         style={{ marginTop: 20 }}
//       >
//         Logout
//       </Button>
//       <AddMovieForm />
//       <MoviesList />
//     </div>
//   );
// };

// export default Dashboard;


'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@mui/material/Button';
import { deleteCookie } from '../../utils/deleteCookie';
import { getCookie } from '../../utils/getCookie';
import MoviesList from '@/components/MovieList/MovieList';
import AddMovieForm from '@/components/AddMovieForm/AddMovieForm';
import { getList, Movie } from '../../api/movies/getList'; // скоригуй шлях

const Dashboard: React.FC = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [moviesLoading, setMoviesLoading] = useState(false);

  // Функція завантаження фільмів
  const fetchMovies = async () => {
    setMoviesLoading(true);
    try {
      const response = await getList();
      setMovies(response.data);
    } catch (error) {
      console.error('Failed to fetch movies', error);
    } finally {
      setMoviesLoading(false);
    }
  };

  useEffect(() => {
    const token = getCookie('token');
    if (!token) {
      router.replace('/login');
    } else {
      setLoading(false);
      fetchMovies();
    }
  }, [router]);

  const handleLogout = () => {
    deleteCookie('token');
    router.push('/login');
  };

  if (loading) {
    return <p>Завантаження...</p>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard!</p>
      <Button
        variant="contained"
        color="primary"
        onClick={handleLogout}
        style={{ marginTop: 20 }}
      >
        Logout
      </Button>
      <AddMovieForm onMovieAdded={fetchMovies} />
      <MoviesList movies={movies} loading={moviesLoading} />
    </div>
  );
};

export default Dashboard;
