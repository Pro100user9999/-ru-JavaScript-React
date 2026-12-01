import { useForm } from "react-hook-form";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router";

function SignInPage() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(data) {
    try {
      const response = await fetch(
        "https://realworld.habsida.net/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user: {
              email: data.email,
              password: data.password,
            },
          }),
        },
      );

      const result = await response.json();
      if (!response.ok) {
        const fields = ["email", "password"];
        let hasFieldErrors = false;

        for (const field of fields) {
          if (result.errors?.[field]) {
            setError(field, {
              type: "server",
              message: result.errors[field].join(", "),
            });

            hasFieldErrors = true;
          }
        }

        if (hasFieldErrors) {
          return;
        }

        throw new Error("Sign in failed");
      }

      login(result.user);
      navigate("/articles", { replace: true });
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: error.message || "Sign in failed",
      });
    }
  }

  const inputStyles =
    "h-12 w-full rounded-lg border bg-white px-5 text-base text-gray-700 placeholder:text-gray-400 outline-none transition focus:ring-2 focus:ring-[#5cb85c]/20";
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mx-auto mt-20 w-full max-w-lg px-4 pb-12"
    >
      <h1 className="mb-3 text-center text-4xl font-bold text-[#333]">
        Sign In
      </h1>

      <div className="mb-4">
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          type="email"
          id="email"
          placeholder="Email address"
          className={`${inputStyles} ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
          aria-invalid={!!errors.email}
          {...register("email", {
            required: "Enter your email address",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address",
            },
          })}
        />
        {errors.email && <p className="text-red-600">{errors.email.message}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="password" className="sr-only">
          Password
        </label>
        <input
          type="password"
          id="password"
          placeholder="Password"
          className={`${inputStyles} ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
          aria-invalid={!!errors.password}
          {...register("password", {
            required: "Enter your password",
          })}
        />
        {errors.password && (
          <p className="text-red-600">{errors.password.message}</p>
        )}
      </div>

      {errors.root?.server && (
        <p className="text-red-600" role="alert">
          {errors.root.server.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-[#5cb85c] px-8 py-2.5 text-base text-white transition hover:bg-[#449d44] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sign In..." : "Sign In"}
      </button>
    </form>
  );
}

export default SignInPage;
