import { BASE_URL } from "./BaseURL";

export async function ArticleById(slug, { signal } = {}) {
  const response = await fetch(
    `${BASE_URL}/articles/${encodeURIComponent(slug)}`,
    {
      signal,
    },
  );

  if (!response.ok) {
    throw new Error(`Не удалось загрузить статью: ${response.status}`);
  }

  const data = await response.json();
  return data.article;
}

export async function deleteArticle(slug, token) {
  const response = await fetch(
    `${BASE_URL}/articles/${encodeURIComponent(slug)}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Token ${token}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Не удалось удалить статью: ${response.status}`);
  }
}

export async function toggellikeds(slug) {
  const URL = `${BASE_URL}/articles/${encodeURIComponent(slug)}/favorite`;
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error(`Войдите, чтобы поставить лайк`);
  }

  const response = await fetch(URL, {
    method: "POST",
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Не удалось поставить лайк: ${response.status}`);
  }
  const result = await response.json();
  return result.article;
}

export async function ArticlesPagination({ limit, offset, signal }) {
  const response = await fetch(
    `${BASE_URL}/articles?limit=${limit}&offset=${offset}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`Не удалось загрузить статьи: ${response.status}`);
  }

  return response.json();
}

export async function updateArticle(slug, reset) {
  const response = await fetch(
    `${BASE_URL}/articles/${encodeURIComponent(slug)}`,
  );
  const result = await response.json();

  if (!response.ok) {
    throw new Error(`Ошибка загрузки статьи: ${response.status}`);
  }
  reset({
    title: result.article.title,
    description: result.article.description,
    body: result.article.body,
  });
}

export async function createArticle(token, data) {
  const response = await fetch(`${BASE_URL}/articles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify({
      article: {
        title: data.title,
        description: data.description,
        body: data.body,
      },
    }),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(`Ошибка создание статьи: ${response.status}`);
  }

  return result.article;
}
