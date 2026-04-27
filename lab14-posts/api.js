const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Базовая функция запроса с обработкой ошибок.
 * Бросает ошибку, если HTTP-статус не 2xx.
 */
async function apiFetch(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Ошибка ${response.status}: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Получить список всех постов.
 */
async function getPosts() {
  return apiFetch(`${BASE_URL}/posts`);
}

/**
 * Получить один пост по id.
 */
async function getPost(id) {
  return apiFetch(`${BASE_URL}/posts/${id}`);
}

/**
 * Получить комментарии к посту по его id.
 */
async function getComments(postId) {
  return apiFetch(`${BASE_URL}/posts/${postId}/comments`);
}
