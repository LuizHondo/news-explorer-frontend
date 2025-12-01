// Prefer env override for easier switching between local/dev/prod.
const DEFAULT_BASE_URL = "http://localhost:3000";
export const BASE_URL = import.meta?.env?.VITE_API_BASE_URL || DEFAULT_BASE_URL;

const handleResponse = async (response) => {
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    const message = text || response.statusText || "Request failed";
    return Promise.reject(`Error ${response.status}: ${message}`);
  }
  return response.json();
};

export const register = (email, password, name) =>
  fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password, name }),
  }).then(handleResponse);

export const authorize = (password, email) =>
  fetch(`${BASE_URL}/signin`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ password, email }),
  })
    .then(handleResponse)
    .then((data) => {
      if (data.token) {
        localStorage.setItem("jwt", data.token);
        return data;
      }
      return Promise.reject("Token not returned from server");
    });

export const checkToken = (token) =>
  fetch(`${BASE_URL}/users/me`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  }).then(handleResponse);
