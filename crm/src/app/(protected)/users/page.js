"use client";

import DataTable from "@/components/ui/DataTable";
import { useState, useEffect } from "react";
import { allUsersApi } from "@/lib/api/api";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);

      const res = await allUsersApi.getAllUsers();


        const mappedUsers = res.users.map((user) => ({
          name: user.name || "-",
          email: user.email || "-",
           status: user.status ? "Active" : "Inactive",
          joinDate: new Date(user.createdAt).toLocaleDateString(),
        }));

        setUsers(mappedUsers);
      } catch (error) {
        console.error("Failed to load users", error);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);


  const columns = [
    { key: "name", label: "Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (value) => (
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            value === "Active"
              ? "bg-green-500/20 text-green-300"
              : "bg-white/10 text-white/60"
          }`}
        >
          {value}
        </span>
      ),
    },
    { key: "joinDate", label: "Join Date", sortable: true },
  ];
  if (loading) {
    return <p className="text-white">Loading users...</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Users</h1>
        <p className="text-white/60">
          Manage and view all users in your system.
        </p>
      </div>

      <DataTable columns={columns} data={users} />
    </div>
  );
}
