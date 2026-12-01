import { useContext } from "react";
import { useForm } from "react-hook-form";
import AuthContext from "../context/AuthContext";

function SettingsPage() {
  const { user, login } = useContext(AuthContext);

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

  async function onSubmit(data) {
    const updatedUser = {
      username: data.username,
      email: data.email,
      image: data.image,
    };

    if (data.password) {
      updatedUser.password = data.password;
    }

    try {
      const response = await fetch("https://realworld.habsida.net/api/user", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${user.token}`,
        },
        body: JSON.stringify({
          user: updatedUser,
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        const fields = ["username", "email", "password", "image"];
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

        throw new Error("Failed to update profile");
      }

      login(result.user);
      reset({
        username: result.user.username,
        email: result.user.email,
        image: result.user.image ?? "",
        password: "",
      });
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: error.message || "Failed to update profile",
      });
    }
  }

  function validateImageUrl(value) {
    if (!value) {
      return true;
    }

    try {
      const url = new URL(value);

      return (
        ["http:", "https:"].includes(url.protocol) ||
        "Enter an HTTP or HTTPS URL"
      );
    } catch {
      return "Enter a valid URL";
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
        Your Settings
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
          placeholder="New password"
          autoComplete="new-password"
          className={`${inputStyles} ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
          aria-invalid={!!errors.password}
          {...register("password", {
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
        <label htmlFor="image" className="sr-only">
          Image
        </label>
        <input
          type="url"
          id="image"
          placeholder="Avatar image URL"
          className={`${inputStyles} ${
            errors.image ? "border-red-500" : "border-gray-300"
          }`}
          aria-invalid={!!errors.image}
          {...register("image", { validate: validateImageUrl })}
        />
        {errors.image && <p className="text-red-600">{errors.image.message}</p>}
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
        {isSubmitting ? "Saving..." : "Save"}
      </button>
    </form>
  );
}

export default SettingsPage;
