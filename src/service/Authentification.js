import { BASE_URL } from "./BaseURL";

export async function singUp(data, setUser) {
  const response = await fetch(`${BASE_URL}/users`, {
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
    const messages = result?.errors?.body ?? [];

    if (
      messages.some((message) =>
        message.includes("UNIQUE constraint failed: users.username"),
      )
    ) {
      throw new Error("Это имя пользователя уже занято. Выберите другое.");
    }

    if (
      messages.some((message) =>
        message.includes("UNIQUE constraint failed: users.email"),
      )
    ) {
      throw new Error(
        "Этот email уже зарегистрирован. Войдите или укажите другой.",
      );
    }

    throw new Error(
      "Не удалось зарегистрироваться. Проверьте введённые данные.",
    );
  }

  setUser(result.user);
  localStorage.setItem("token", result.user.token);
}

export async function singIn(data, setUser) {
  const response = await fetch(`${BASE_URL}/users/login`, {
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
  });

  const result = await response.json();
  if (!response.ok) {
    const messages = result?.errors?.body ?? [];

    if (messages.includes("Invalid credentials")) {
      throw new Error("Неверный email или пароль.");
    }

    throw new Error("Не удалось войти. Попробуйте ещё раз.");
  }
  setUser(result.user);
  localStorage.setItem("token", result.user.token);
}

export async function settings(token, setUser, userData) {
  const response = await fetch(`${BASE_URL}/user`, {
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
}

export async function userById(token, setUser) {
  const response = await fetch(`${BASE_URL}/user`, {
    method: "GET",
    headers: {
      Authorization: `Token ${token}`,
    },
  });
  const result = await response.json();
  if (!response.ok) return;
  setUser(result.user);
}
