import { deleteCookie } from "../cookie.helper";
import { apiFetch, setAccessToken, clearAccessToken } from "./fetcher";

// Login APi 
export const AuthAPI = {
    login: async (data) => {
        const res = await apiFetch("/auth/login", {
            method: "POST",
            body: data,
        });
        setAccessToken(res.accessToken);
        return res;
    },

    logout: async () => {
        await apiFetch("/auth/logout", { method: "POST" });
        deleteCookie("refreshToken");
        clearAccessToken();
    },

    refresh: async () => {
        const res = await apiFetch("/auth/refresh", {
            method: "POST",
        });
        setAccessToken(res.accessToken);
        return res;
    },

    profile: () => apiFetch("/auth/profile"),
};

// Sidebar Api
export const SidebarAPI = {
    getSidebarItems: () => apiFetch("/sidebar"),

};

//  All Users  APi
export const allUsersApi = {
  getAllUsers: async () => {
    return await apiFetch("/admin/allUsers", {
      method: "GET",
    });
  },
};

//All  Admin  Api
export const admins = {
  getAllAdmin: async () => {
    return await apiFetch("/admin/allAdmin", {
      method: "GET",
    });
  },
};

// ==================== PERMISSION API ====================
export const roleApi = {
  // 1. Get all users with permissions
  getUsersWithPermissions: async () => {
    return await apiFetch("/permissions/users/permissions", {
      method: "GET",
    });
  },

  // 2. Get permissions for specific user (example: user ID 6)
  getUserPermissions: async (userId) => {
    return await apiFetch(`/permissions/user/${userId}`, {
      method: "GET",
    });
  },

  // 3. Revoke permission from user
  revokePermission: async (userId, permissionId) => {
    return await apiFetch("/permissions/revoke", {
      method: "POST",
      body: JSON.stringify({ userId, permissionId }),
    });
  },

  // 4. Grant permission to user
  grantPermission: async (userId, permissionId) => {
    return await apiFetch("/permissions/grant", {
      method: "POST",
      body: JSON.stringify({ userId, permissionId }),
    });
  },
};