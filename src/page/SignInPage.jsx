import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function SignInPage() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);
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
        throw new Error(`Ошибка входа: ${response.status}`);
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
        Sign In
      </h1>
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
          })}
        />
        {errors.password && <p role="alert">{errors.password.message}</p>}
      </div>
      {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-[#5cb85c] px-8 py-2.5 text-base text-white transition"
      >
        {isSubmitting ? "Sign In..." : "Sign In"}
      </button>
    </form>
  );
}

export default SignInPage;
