import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Markdown from "react-markdown";
import { Link, useNavigate } from "react-router";
import Loader from "../loaders/Loader.jsx";
import ConfirmationModal from "../component/modal/ConfirmationModal.jsx";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function ArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { user } = useContext(UserContext);
  const isAuthor = Boolean(user && user.username === article?.author?.username);

  async function handleDelete() {
    const token = localStorage.getItem("token");
    try {
      setIsDeleting(true);
      const response = await fetch(
        `https://realworld.habsida.net/api/articles/${encodeURIComponent(slug)}`,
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
      navigate("/articles");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsDeleting(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();

    async function loadArticle() {
      setIsLoading(true);
      setError(null);
      setArticle(null);

      try {
        const response = await fetch(
          `https://realworld.habsida.net/api/articles/${encodeURIComponent(slug)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Не удалось загрузить статью: ${response.status}`);
        }

        const data = await response.json();
        if (!controller.signal.aborted) {
          setArticle(data.article);
        }
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadArticle();
    return () => controller.abort();
  }, [slug]);

  return (
    <main>
      {isLoading && <Loader text="Загрузка статьи..." />}
      {error && (
        <p className="text-red-500" role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && article && (
        <article>
          <section className="bg-[#333333] py-10 text-white">
            <div className="mx-auto max-w-3xl px-4">
              <h1 className="text-3xl font-bold">{article.title}</h1>

              <div className="text-sm text-[#5cb85c] mt-4">
                {article.author.username}
                <time
                  dateTime={article.createdAt}
                  className="block text-xs text-gray-400"
                >
                  {new Date(article.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
              </div>
            </div>
          </section>
          <div className="mx-auto max-w-3xl px-4 py-6">
            <Link
              to="/articles"
              className="mb-4 inline-block text-blue-600 hover:underline"
            >
              ← К списку статей
            </Link>
            {article.description && (
              <p className="mt-2">{article.description}</p>
            )}
            {article.body && (
              <div className="prose prose-neutral max-w-none">
                <Markdown>{article.body}</Markdown>
              </div>
            )}

            {article.tagList.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {article.tagList.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gray-300 px-2 py-0.5 text-xs text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="text-sm font-medium text-[#5cb85c]">
                {article.author.username}
                <time
                  dateTime={article.createdAt}
                  className="block text-xs text-gray-400"
                >
                  {new Date(article.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
              </div>
              {isAuthor && (
                <div className="flex items-center gap-3">
                  <Link
                    to={`/articles/${article.slug}/edit`}
                    className="text-sm text-[#61BB61] hover:text-green-900 px-3 py-2 rounded-lg border-2 border-[#61BB61]/75"
                  >
                    Edit
                  </Link>
                  <div className="text-sm text-red-600 hover:text-red-900 px-3 py-2 rounded-lg border-2 border-red-500/75">
                    <ConfirmationModal
                      onConfirm={handleDelete}
                      disabled={isDeleting}
                    />
                  </div>
                </div>
              )}
              <button
                type="button"
                disabled
                title="Войдите, чтобы поставить лайк"
                className="cursor-not-allowed rounded bg-[#5cb85c] px-3 py-2 text-sm text-white"
              >
                ♡ Favorite article {article.favoritesCount}
              </button>
            </div>
          </div>
        </article>
      )}
      <div className="mx-auto max-w-3xl px-4">
        {!isLoading && !error && !article && <p>Статья не найдена</p>}
      </div>
    </main>
  );
}

export default ArticlePage;
