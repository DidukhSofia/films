import {getCookie} from '../../utils/getCookie';

export interface Movie {
  id: number;
  title: string;
  year: number;
  format: string;
  actors: string[];
  createdAt: string;
  updatedAt: string;
}

export interface MoviesResponse {
  data: Movie[];
  meta: {
    total: number;
  };
  status: number;
}

async function getList(): Promise<MoviesResponse> {
  const token = getCookie('token');
  if (!token) {
    throw new Error('Token not found in cookies');
  }


  const response = await fetch(`http://localhost:8000/api/v1/movies`, {
    headers: {
      Authorization: token,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch movies: ${response.statusText}`);
  }

  const data: MoviesResponse = await response.json();
  return data;
}


export {getList };