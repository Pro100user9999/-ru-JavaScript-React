import { useEffect, useState } from "react";
import Loader from "../loaders/Loader";

function PopularTags() {
  const [tag, setTag] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTags() {
      try {
        const response = await fetch("https://realworld.habsida.net/api/tags", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Не удалось загрузить теги: ${response.status}`);
        }

        const data = await response.json();
        if (!controller.signal.aborted) {
          setTag(data.tags);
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

    loadTags();

    return () => controller.abort();
  }, []);

  return (
    <section className="mb-4 rounded-lg border border-gray-300 p-4">
      <h2 className="text-sm font-semibold">Popular Tags</h2>
      {isLoading && <Loader text="Загрузка тегов..." />}
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
      {!isLoading && !error && tag.length === 0 && (
        <p className="mt-2 text-sm text-gray-500">Тегов пока нет</p>
      )}
      {!isLoading && !error && tag.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tag.slice(0, 5).map((tag) => (
            <span
              className="rounded-full border border-gray-300 px-2 py-0.5 text-xs text-gray-400"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

export default PopularTags;
