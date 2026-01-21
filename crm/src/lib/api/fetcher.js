import { useEffect } from "react";
import { getCookie, setCookie } from "../cookie.helper";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

let accessToken = null;

/* ===========================
   SET TOKEN AFTER LOGIN
=========================== */
export function setAccessToken(token) {
  setCookie("accessToken", token);
  accessToken = token;
}

/* ===========================
   CLEAR TOKEN (LOGOUT)
=========================== */
export function clearAccessToken() {
  accessToken = null;
}


function getAccessToken() {

  const token = getCookie("accessToken");
  if (token) {
    accessToken = token;
  }

}


/* ===========================
   GLOBAL FETCH
=========================== */
export async function apiFetch(
  url,
  { method = "GET", body, headers = {}, retry = true } = {}
) {

  getAccessToken();

  const res = await fetch(`${API_BASE}${url}`, {
    method,
    credentials: "include", // 🔐 refresh cookie
    headers: {
      "Content-Type": "application/json",
      ...(accessToken && {
        Authorization: `Bearer ${accessToken}`,
      }),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  console.log(res.status);

  // 🔁 ACCESS TOKEN EXPIRED
  if (res.status === 401 && retry) {

    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return apiFetch(url, { method, body, headers, retry: false });
    }
  }

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    throw new Error(data?.message || "API Error");
  }

  return data;
}


async function refreshAccessToken() {
  try {
    const res = await fetch(`${API_BASE}/auth/refresh`, {
      method: "POST",
      credentials: "include", // refresh cookie
    });

    if (!res.ok) return false;

    const data = await res.json();

    setAccessToken(data.accessToken); // 🔄 update globally
    return true;
  } catch {
    clearAccessToken();
    return false;
  }
}
