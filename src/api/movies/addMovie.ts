import { getCookie } from '../../utils/getCookie';

export interface Movie {
  id: number;
  title: string;
  year: number;
  format: string;
  actors: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AddMovieParams {
  title: string;
  year: number;
  format: string;
  actors: string[];
}

export interface AddMovieResponse {
  data: Movie;
  status: number;
}

async function addMovie(params: AddMovieParams): Promise<AddMovieResponse> {
  const token = getCookie('token');
  if (!token) {
    throw new Error('Token not found in cookies');
  }

  const response = await fetch('http://localhost:8000/api/v1/movies', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: token,
    },
    body: JSON.stringify(params),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to add movie: ${response.status} ${errorText}`);
  }

  const data: AddMovieResponse = await response.json();
  return data;
}

export { addMovie };
