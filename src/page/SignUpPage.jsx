import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function SignUpPage() {
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(data) {
    try {
      const response = await fetch("https://realworld.habsida.net/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user: {
            username: data.username,
            email: data.email,
            password: data.password,
          },
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(`Ошибка регистрации: ${response.status}`);
      }
      setUser(result.user);
      localStorage.setItem("token", result.user.token);
      navigate("/articles", { replace: true });
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: error.message,
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mx-auto mt-20 w-full max-w-lg px-4 pb-12"
    >
      <h1 className="mb-3 text-center text-4xl font-bold text-[#333]">
        Sign Up
      </h1>
      <div className="mb-4">
        <label htmlFor="username" className="sr-only">
          username
        </label>
        <input
          className="h-12 w-full rounded-lg border bg-white px-5 text-base text-gray-700 placeholder:text-gray-400 outline-none transition"
          type="text"
          id="username"
          placeholder="username"
          aria-invalid={errors.username ? "true" : "false"}
          {...register("username", {
            required: "username is required",
            minLength: {
              value: 3,
              message: "username must be at least 3 characters",
            },
            maxLength: {
              value: 20,
              message: "username must consist of no more than 20 characters.",
            },
          })}
        />
        {errors.username && <p role="alert">{errors.username.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="sr-only">
          email
        </label>
        <input
          className="h-12 w-full rounded-lg border bg-white px-5 text-base text-gray-700 placeholder:text-gray-400 outline-none transition"
          type="email"
          id="email"
          placeholder="email"
          aria-invalid={errors.email ? "true" : "false"}
          {...register("email", {
            required: "email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
          })}
        />
        {errors.email && <p role="alert">{errors.email.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="password" className="sr-only">
          password
        </label>
        <input
          className="h-12 w-full rounded-lg border bg-white px-5 text-base text-gray-700 placeholder:text-gray-400 outline-none transition"
          type="password"
          id="password"
          placeholder="password"
          aria-invalid={errors.password ? "true" : "false"}
          {...register("password", {
            required: "password is required",
            minLength: {
              value: 6,
              message: "password must be at least 6 characters",
            },
            maxLength: {
              value: 40,
              message: "password must consist of no more than 40 characters.",
            },
          })}
        />
        {errors.password && <p role="alert">{errors.password.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="repeat password" className="sr-only">
          repeat password
        </label>
        <input
          className="h-12 w-full rounded-lg border bg-white px-5 text-base text-gray-700 placeholder:text-gray-400 outline-none transition"
          type="password"
          id="repeat password"
          placeholder="repeat password"
          aria-invalid={errors.repeatPassword ? "true" : "false"}
          {...register("repeatPassword", {
            required: "repeat password is required",
            validate: (value, formValues) =>
              value === formValues.password || "Passwords do not match",
          })}
        />
        {errors.repeatPassword && (
          <p role="alert">{errors.repeatPassword.message}</p>
        )}
      </div>
      <div className="mb-4">
        <label
          htmlFor="consent"
          className="flex cursor-pointer items-start gap-2 text-sm text-gray-600"
        >
          <input
            type="checkbox"
            id="consent"
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#5cb85c]"
            aria-invalid={!!errors.consent}
            {...register("consent", {
              required:
                "You must consent to the processing of your personal data",
            })}
          />
          <span>I consent to the processing of my personal data</span>
        </label>

        {errors.consent && (
          <p className="mt-1 text-sm text-red-600">{errors.consent.message}</p>
        )}
      </div>
      {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-[#5cb85c] px-8 py-2.5 text-base text-white transition"
      >
        {isSubmitting ? "Sign Up..." : "Sign Up"}
      </button>
    </form>
  );
}

export default SignUpPage;
