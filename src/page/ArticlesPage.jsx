import { useState, useEffect } from "react";
import { Link } from "react-router";
import Loader from "../loaders/Loader";
import PopularTags from "../component/PopularTags";
import { toggellikeds } from "../service/ArticlesApi";
import { ArticlesPagination } from "../service/ArticlesApi";

const LIMIT = 3;
function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [articlesCount, setArticlesCount] = useState(0);
  const [likeError, setLikeError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const offset = (page - 1) * LIMIT;

    async function loadArticles() {
      setIsLoading(true);
      setError(null);

      try {
        const { articles, articlesCount } = await ArticlesPagination({
          limit: LIMIT,
          offset,
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setArticles(articles);
          setArticlesCount(articlesCount);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadArticles();

    return () => controller.abort();
  }, [page]);

  const totalPages = Math.ceil(articlesCount / LIMIT);

  const visibleCount = Math.min(7, totalPages);

  const startPage = Math.max(
    1,
    Math.min(page - 3, totalPages - visibleCount + 1),
  );

  const pageNumbers = Array.from(
    { length: visibleCount },
    (_, index) => startPage + index,
  );

  async function handleLiked(slug) {
    setLikeError(null);
    try {
      const updatedlikes = await toggellikeds(slug);

      setArticles((currentArticles) =>
        currentArticles.map((article) =>
          article.slug === updatedlikes.slug ? updatedlikes : article,
        ),
      );
    } catch (error) {
      setLikeError(error.message);
    }
  }

  return (
    <main>
      <section className="bg-[#5cb85c] px-4 py-10 text-center text-white">
        <h1 className="text-5xl font-bold">Realworld Blog</h1>
        <p className="mt-2 text-lg">A place to share your knowledge.</p>
      </section>
      <div className="mx-auto max-w-3xl px-4 py-6">
        <PopularTags />
        {isLoading && <Loader text="Загрузка статей..." />}
        {error && (
          <p className="text-red-500" role="alert">
            {error}
          </p>
        )}
        {likeError && (
          <p className="text-red-500" role="alert">
            {likeError}
          </p>
        )}
        {!isLoading && !error && articles.length === 0 && (
          <p>Статей пока нет</p>
        )}
        {!isLoading && !error && articles.length > 0 && (
          <ul className="space-y-4">
            {articles.map((article) => (
              <li
                key={article.slug}
                className="rounded-lg border border-gray-300 p-4"
              >
                <div className="flex items-start justify-between gap-4">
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
                  <button
                    type="button"
                    onClick={() => handleLiked(article.slug)}
                    title="Поставить лайк"
                    className="shrink-0 rounded border border-[#5cb85c] px-3 py-1 text-[#5cb85c]"
                  >
                    {article.favorited ? "♥" : "♡"} {article.favoritesCount}
                  </button>
                </div>
                <h2 className="mt-3">
                  <Link
                    to={`/articles/${article.slug}`}
                    className="text-xl font-semibold leading-snug hover:text-[#5cb85c]"
                  >
                    {article.title}
                  </Link>
                </h2>
                {article.description && (
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">
                    {article.description}
                  </p>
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
              </li>
            ))}
          </ul>
        )}
        {totalPages > 1 && (
          <nav className="mt-6 flex flex-wrap items-center justify-center">
            {pageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                disabled={isLoading}
                onClick={() => setPage(pageNumber)}
                aria-current={pageNumber === page ? "page" : undefined}
                className={`-ml-px min-w-9 border border-[#5cb85c] px-3 py-1 first:ml-0 disabled:cursor-not-allowed disabled:opacity-40 ${
                  pageNumber === page
                    ? "bg-[#5cb85c] text-white"
                    : "bg-white text-[#5cb85c]"
                }`}
              >
                {pageNumber}
              </button>
            ))}
          </nav>
        )}
      </div>
    </main>
  );
}

export default ArticlesPage;
