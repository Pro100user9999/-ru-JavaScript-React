import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

function NewArticlePage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      body: "",
    },
  });

  async function onSubmit(data) {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        "https://realworld.habsida.net/api/articles",
        {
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
        },
      );

      const result = await response.json();
      if (!response.ok) {
        throw new Error(`Ошибка создание статьи: ${response.status}`);
      }
      navigate(`/articles/${encodeURIComponent(result.article.slug)}`);
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: error.message,
      });
    }
  }
  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mx-auto mt-20 w-full max-w-lg px-4 pb-12"
      >
        <h1 className="mb-3 text-center text-4xl font-bold text-[#333]">
          New Article
        </h1>
        <div className="mb-4">
          <label htmlFor="title" className="sr-only">
            title
          </label>
          <input
            className="h-12 w-full rounded-lg border bg-white px-5 text-base text-gray-700 placeholder:text-gray-400 outline-none transition"
            type="text"
            id="title"
            placeholder="title"
            aria-invalid={errors.title ? "true" : "false"}
            {...register("title", {
              required: "title is required",
            })}
          />
          {errors.title && <p role="alert">{errors.title.message}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="sr-only">
            description
          </label>
          <input
            className="h-12 w-full rounded-lg border bg-white px-5 text-base text-gray-700 placeholder:text-gray-400 outline-none transition"
            type="text"
            id="description"
            placeholder="description"
            aria-invalid={errors.description ? "true" : "false"}
            {...register("description", {
              required: "description is required",
            })}
          />
          {errors.description && (
            <p role="alert">{errors.description.message}</p>
          )}
        </div>
        <div className="mb-4">
          <label htmlFor="body" className="sr-only">
            body
          </label>
          <textarea
            name="body"
            placeholder="Please fill out the article."
            id="body"
            className="h-25 w-full rounded-lg border bg-white px-5 text-base text-gray-700 placeholder:text-gray-400 outline-none transition"
            {...register("body", {
              required: "body is required",
            })}
          ></textarea>
          {errors.body && <p role="alert">{errors.body.message}</p>}
        </div>
        {errors.root?.server && (
          <p role="alert">{errors.root.server.message}</p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-[#5cb85c] px-8 py-2.5 text-base text-white-900 transition"
        >
          {isSubmitting ? "Saving..." : "Save"}
        </button>
      </form>
    </>
  );
}

export default NewArticlePage;
