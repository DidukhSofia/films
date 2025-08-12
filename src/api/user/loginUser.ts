import { Interface } from "readline";

export interface LoginData {
  email: string;
  password: string;
}


interface LoginResponseSuccess {
  status: 1;
  token: string;
};

interface LoginResponseError {
  status: 0;
  error: {
    fields: { email?: string; password?: string };
    code?: string;
  };
};

export type LoginResponse = LoginResponseSuccess | LoginResponseError;

async function loginUser(credentials: LoginData): Promise<LoginResponse> {
  const response = await fetch('http://localhost:8000/api/v1/sessions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();

  // Повертаємо відповідь з сервера у будь-якому разі
  return data;
}

export { loginUser };