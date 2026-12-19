const USER_URL = "https://realworld.habsida.net/api";

export async function getSingUpSubmit(data, setUser) {
  const response = await fetch(`${USER_URL}/users`, {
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
}

export async function getSingInSubmit(data, setUser) {
  const response = await fetch(`${USER_URL}/users/login`, {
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
    throw new Error(`Ошибка входа: ${response.status}`);
  }
  setUser(result.user);
  localStorage.setItem("token", result.user.token);
}

export async function getSettingsPage(token, setUser, userData) {
  const response = await fetch(`${USER_URL}/user`, {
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

export async function getRestoreUser(token, setUser) {
  const response = await fetch(`${USER_URL}/user`, {
    method: "GET",
    headers: {
      Authorization: `Token ${token}`,
    },
  });
  const result = await response.json();
  if (!response.ok) return;
  setUser(result.user);
}
