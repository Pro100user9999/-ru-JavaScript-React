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
