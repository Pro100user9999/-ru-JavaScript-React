import { useContext, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

function SettingsPage() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      username: user.username,
      email: user.email,
      password: "",
      image: user.image ?? "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        username: user.username || "",
        email: user.email || "",
        image: user.image || "",
        password: user.password || "",
      });
    }
  }, [user, reset]);

  async function onSubmit(data) {
    const token = localStorage.getItem("token");
    const userData = {
      username: data.username,
      email: data.email,
      image: data.image,
    };
    if (data.password?.trim()) {
      userData.password = data.password;
    }
    try {
      const response = await fetch("https://realworld.habsida.net/api/user", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({ user: userData }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(`Failed to update profile: ${response.status}`);
      }
      setUser(result.user);
      navigate("/profile", { replace: true });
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
        Settings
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
          placeholder="new password"
          autoComplete="new-password"
          aria-invalid={errors.password ? "true" : "false"}
          {...register("password", {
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
        <label htmlFor="image" className="sr-only">
          Image
        </label>
        <input
          type="url"
          id="image"
          placeholder="Avatar image URL"
          className="h-12 w-full rounded-lg border bg-white px-5 text-base text-gray-700 placeholder:text-gray-400 outline-none transition"
          aria-invalid={!!errors.image}
          {...register("image")}
        />
        {errors.image && <p className="text-red-600">{errors.image.message}</p>}
      </div>
      {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-[#5cb85c] px-8 py-2.5 text-base text-white transition hover:bg-[#449d44] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Updating..." : "Update Settings"}
      </button>
    </form>
  );
}

export default SettingsPage;
