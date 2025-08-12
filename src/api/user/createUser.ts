export interface CreateUserData {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
}

export interface CreateUserResponseSuccess {
  status: 1;
  token: string;
}

export interface CreateUserResponseError {
  status: 0;
  error: {
    fields: { email?: string };
    code: string;
  };
}

export type CreateUserResponse = CreateUserResponseSuccess | CreateUserResponseError;

async function createUser(userData: CreateUserData): Promise<CreateUserResponse> {
  const response = await fetch('http://localhost:8000/api/v1/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  return data;
}

export { createUser };