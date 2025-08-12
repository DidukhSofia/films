import { getCookie } from '../../utils/getCookie';

export interface MovieDetails {
  id: string;
  title: string;
  year: number;
  format: string;
  actors: string[];
  createdAt: string;
  updatedAt: string;
}

async function getMovieById(id: number): Promise<MovieDetails> {
  const token = getCookie('token');
  if (!token) {
    throw new Error('Токен не знайдено');
  }

  const response = await fetch(`http://localhost:8000/api/v1/movies/${id}`, {
    headers: { Authorization: token },
  });

  if (!response.ok) {
    throw new Error('Не вдалося завантажити фільм');
  }

  const json = await response.json();
  return json.data; 
}

export { getMovieById };