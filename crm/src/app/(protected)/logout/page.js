"use client";

export default function LogoutPage() {
  document.cookie = "auth_token=; Max-Age=0; path=/";
  window.location.href = "/login";
}
