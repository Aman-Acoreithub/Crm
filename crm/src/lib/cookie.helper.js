"use client";

/**
 * SET / UPDATE COOKIE
 */
export function setCookie(name, value, days = 1) {
  if (typeof document === "undefined") return;

  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);

  document.cookie =
    `${name}=${encodeURIComponent(value)};` +
    ` expires=${expires.toUTCString()};` +
    ` path=/;` +
    ` SameSite=Lax`;
}

/**
 * GET COOKIE
 */
export function getCookie(name) {
  if (typeof document === "undefined") return null;

  const cookies = document.cookie.split("; ");
  const found = cookies.find(row => row.startsWith(name + "="));

  return found ? decodeURIComponent(found.split("=")[1]) : null;
}

/**
 * DELETE COOKIE
 */
export function deleteCookie(name) {
  if (typeof document === "undefined") return;

  document.cookie =
    `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

/**
 * UPDATE COOKIE (same as set)
 */
export function updateCookie(name, value, days = 1) {
  setCookie(name, value, days);
}
