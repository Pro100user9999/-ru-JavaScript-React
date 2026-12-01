import { useForm } from "react-hook-form";
import { useContext } from "react";
import { useNavigate } from "react-router";
import AuthContext from "../context/AuthContext";

function SignUpPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    getValues,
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
        const fields = ["email", "username", "password"];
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

        throw new Error("Registration failed");
      }

      login(result.user);
      navigate("/articles", { replace: true });
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: error.message || "Registration failed",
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
        Sign Up
      </h1>

      <div className="mb-4">
        <label htmlFor="username" className="sr-only">
          Username
        </label>
        <input
          type="text"
          id="username"
          placeholder="Username"
          className={`${inputStyles} ${
            errors.username ? "border-red-500" : "border-gray-300"
          }`}
          aria-invalid={!!errors.username}
          {...register("username", {
            required: "Enter your username",
            minLength: {
              value: 3,
              message: "Username must be at least 3 characters",
            },
            maxLength: {
              value: 20,
              message: "Username must be no more than 20 characters",
            },
          })}
        />
        {errors.username && (
          <p className="text-red-600">{errors.username.message}</p>
        )}
      </div>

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
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
            maxLength: {
              value: 40,
              message: "Password must be no more than 40 characters",
            },
          })}
        />
        {errors.password && (
          <p className="text-red-600">{errors.password.message}</p>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="repeatPassword" className="sr-only">
          Repeat password
        </label>
        <input
          type="password"
          id="repeatPassword"
          placeholder="Repeat Password"
          className={`${inputStyles} ${
            errors.repeatPassword ? "border-red-500" : "border-gray-300"
          }`}
          aria-invalid={!!errors.repeatPassword}
          {...register("repeatPassword", {
            required: "Repeat your password",
            validate: (value) =>
              value === getValues("password") || "Passwords do not match",
          })}
        />
        {errors.repeatPassword && (
          <p className="text-red-600">{errors.repeatPassword.message}</p>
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
        {isSubmitting ? "Sign Up..." : "Sign Up"}
      </button>
    </form>
  );
}

export default SignUpPage;
