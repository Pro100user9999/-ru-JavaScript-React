const ARTICLES_URL = "https://realworld.habsida.net/api/articles";

export async function getArticle(slug, { signal } = {}) {
  const response = await fetch(`${ARTICLES_URL}/${encodeURIComponent(slug)}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Не удалось загрузить статью: ${response.status}`);
  }

  const data = await response.json();
  return data.article;
}

export async function deleteArticle(slug, token) {
  const response = await fetch(`${ARTICLES_URL}/${encodeURIComponent(slug)}`, {
    method: "DELETE",
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Не удалось удалить статью: ${response.status}`);
  }
}

export async function getHandleLiked(slug) {
  const URL = `${ARTICLES_URL}/${encodeURIComponent(slug)}/favorite`;
  const token = localStorage.getItem("token");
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

export async function getArticles({ limit, offset, signal }) {
  const response = await fetch(
    `${ARTICLES_URL}?limit=${limit}&offset=${offset}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`Не удалось загрузить статьи: ${response.status}`);
  }

  return response.json();
}

export async function getLoadArticle(slug, reset) {
  const response = await fetch(
    `https://realworld.habsida.net/api/articles/${encodeURIComponent(slug)}`,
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
