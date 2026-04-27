const BASE_URL = 'http://localhost:8000/api';

let accessToken = null;

/**
 * Базовый запрос. При 401 пробует обновить токен и повторить запрос
 */
async function request(url, options = {}) {
  const response = await fetch(BASE_URL + url, {
    ...options,
    credentials: 'include', // нужно для httpOnly refresh-cookie
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    },
  });

  // Если токен протух — пробуем обновить и повторить
  if (response.status === 401) {
    const refreshed = await tryRefresh();
    if (refreshed) {
      return request(url, options); // повторный запрос с новым токеном
    }
    // Рефреш не помог — разлогиниваем
    setAccessToken(null);
    throw new AuthError('Сессия истекла. Войдите снова.');
  }

  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(data.message || `Ошибка ${response.status}`, response.status);
  }

  return data;
}

async function tryRefresh() {
  try {
    const data = await fetch(BASE_URL + '/refresh', {
      credentials: 'include',
    }).then(r => r.json());

    if (data?.data?.accessToken) {
      setAccessToken(data.data.accessToken);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function setAccessToken(token) {
  accessToken = token;
}

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

class AuthError extends ApiError {
  constructor(message) {
    super(message, 401);
    this.name = 'AuthError';
  }
}

async function register({ email, password, name, age }) {
  const data = await request('/registration', {
    method: 'POST',
    body: JSON.stringify({ email, password, name, age }),
  });
  setAccessToken(data.data.accessToken);
  return data.data;
}

async function login({ email, password }) {
  const data = await request('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setAccessToken(data.data.accessToken);
  return data.data;
}

async function logout() {
  await request('/logout', { method: 'POST' });
  setAccessToken(null);
}

async function refreshSession() {
  return tryRefresh();
}

async function getTodos() {
  const data = await request('/todo');
  return data.data;
}

async function addTodo(description) {
  const data = await request('/todo', {
    method: 'POST',
    body: JSON.stringify({ description }),
  });
  return data.data;
}

async function updateTodo(id, completed) {
  const data = await request(`/todo/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ completed }),
  });
  return data.data;
}

async function deleteTodo(id) {
  const data = await request(`/todo/${id}`, { method: 'DELETE' });
  return data.data;
}

