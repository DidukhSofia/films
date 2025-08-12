// 'use client';

// import React, { useEffect, useState } from 'react';
// import { getList } from '../../api/movies/getList'
// import type { Movie } from '../../api/movies/getList';
// import {
//   List,
//   ListItem,
//   ListItemText,
//   ListItemSecondaryAction,
//   Button,
//   CircularProgress,
//   Typography,
//   Box,
// } from '@mui/material';

// const MoviesList: React.FC = () => {
//   const [movies, setMovies] = useState<Movie[]>([]);
//   const [loading, setLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     setLoading(true);
//     getList()
//       .then((res) => {
//         setMovies(res.data);
//         setError(null);
//       })
//       .catch((err) => {
//         setError(err.message || 'Помилка завантаження фільмів');
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const handleDetails = (movie: Movie) => {
//     alert(`Деталі фільму:\nНазва: ${movie.title}\nРік: ${movie.year}\nФормат: ${movie.format}`);
//     // Тут можна додати навігацію на сторінку деталей або відкриття модалки
//   };

//   const handleDelete = (movieId: number) => {
//     // Тут має бути логіка видалення, наприклад виклик API
//     alert(`Видалити фільм з id: ${movieId}`);
//   };

//   if (loading) {
//     return (
//       <Box display="flex" justifyContent="center" mt={4}>
//         <CircularProgress />
//       </Box>
//     );
//   }

//   if (error) {
//     return (
//       <Typography color="error" align="center" mt={4}>
//         {error}
//       </Typography>
//     );
//   }

//   if (movies.length === 0) {
//     return (
//       <Typography align="center" mt={4}>
//         Фільми не знайдені
//       </Typography>
//     );
//   }

//   return (
//     <List>
//       {movies.map((movie) => (
//         <ListItem key={movie.id} divider>
//           <ListItemText primary={movie.title} secondary={`Рік: ${movie.year}`} />
//           <ListItemSecondaryAction>
//             <Button
//               variant="outlined"
//               size="small"
//               onClick={() => handleDetails(movie)}
//               style={{ marginRight: 8 }}
//             >
//               Детальніше
//             </Button>
//             <Button
//               variant="contained"
//               color="error"
//               size="small"
//               onClick={() => handleDelete(movie.id)}
//             >
//               Видалити
//             </Button>
//           </ListItemSecondaryAction>
//         </ListItem>
//       ))}
//     </List>
//   );
// };

// export default MoviesList;



import React from 'react';
import { Movie } from '../../api/movies/getList';
import { useRouter } from 'next/navigation';

import {
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Button,
  CircularProgress,
  Typography,
  Box,
} from '@mui/material';

interface MoviesListProps {
  movies: Movie[];
  loading: boolean;
}

const MoviesList: React.FC<MoviesListProps> = ({ movies, loading }) => {
    const router = useRouter();
  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (movies.length === 0) {
    return (
      <Typography align="center" mt={4}>
        Фільми не знайдені
      </Typography>
    );
  }
  const handleDetails = (id: number) => {
    router.push(`/movies/${id}`);
  };

  return (
    <List>
      {movies.map((movie) => (
        <ListItem key={movie.id} divider>
          <ListItemText primary={movie.title} secondary={`Рік: ${movie.year}`} />
          <ListItemSecondaryAction>
            <Button
              variant="outlined"
              size="small"
              style={{ marginRight: 8 }}
              onClick={() => handleDetails(movie.id)}
            >
              Детальніше
            </Button>
            <Button variant="contained" color="error" size="small" onClick={() => alert(`Видалити фільм з id: ${movie.id}`)}>
              Видалити
            </Button>
          </ListItemSecondaryAction>
        </ListItem>
      ))}
    </List>
  );
};

export default MoviesList;
