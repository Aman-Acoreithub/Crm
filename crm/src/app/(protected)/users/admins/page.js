"use client";

import DataTable from "@/components/ui/DataTable";
import { useState, useEffect } from "react";
import { admins } from "@/lib/api/api";

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
    async function fetchAdmins() {
      try {
        setLoading(true);

      const res = await admins.getAllAdmin();
console.log("ADMIN API RESPONSE:", res);

        const adminsArray = res?.admins || res?.data || [];
const mappedAdmins = adminsArray.map((admins) => ({
          name: admins.name || "-",
          email: admins.email || "-",
           status: admins.status ? "Active" : "Inactive",
          joinDate: new Date(admins.createdAt).toLocaleDateString(),
        }));

        setUsers(mappedAdmins);
      } catch (error) {
        console.error("Failed to load admins", error);
      } finally {
        setLoading(false);
      }
    }

    fetchAdmins();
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
        <h1 className="text-4xl font-bold text-white mb-2">Admin</h1>
        <p className="text-white/60">
          View and manage admin users.
        </p>
      </div>

      <DataTable columns={columns} data={users} />
    </div>
  );
}
