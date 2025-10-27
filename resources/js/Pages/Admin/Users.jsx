import React, { useEffect, useState } from "react";
import { Head, router } from "@inertiajs/react";
import axios from "axios";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Periodically check if session is still active
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await axios.get("/check-session");
        if (!res.data.active) {
          router.visit("/login"); // auto redirect without refresh
        }
      } catch (error) {
        if (error.response && error.response.status === 401) {
          router.visit("/login");
        }
      }
    }, 5000); // check every 5 seconds

    return () => clearInterval(interval);
  }, []);

  // ✅ Fetch users (listing)
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("/api/admin/users");
      setUsers(res.data.data || []); // safe load
      setLoading(false);
    } catch (err) {
      console.error("Failed to load users:", err);
      setLoading(false);
    }
  };

  // ✅ Logout specific user
  const logoutUser = async (id) => {
    try {
      await axios.post(`/api/admin/logout-user/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  // ✅ Table styles
  const td = {
    border: "1px solid #ccc",
    padding: "8px 10px",
    textAlign: "center",
  };

  const logoutBtn = {
    background: "#e53e3e",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.9rem",
  };

  if (loading) {
    return (
      <div className="p-6 text-center">
        <h2>Loading users...</h2>
      </div>
    );
  }

  return (
    <div className="p-6">
      <Head title="Registered Users" />
      <h1 className="text-2xl font-semibold text-center mb-4">
        👤 Registered Users
      </h1>

      <table className="min-w-full border border-gray-300 shadow-md rounded">
        <thead className="bg-indigo-600 text-white">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Admin</th>
            <th className="border p-2">Created</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={td}>{user.id}</td>
              <td style={td}>{user.name}</td>
              <td style={td}>{user.email}</td>
              <td style={td}>{user.is_admin ? "✅ Yes" : "❌ No"}</td>
              <td style={td}>
                {new Date(user.created_at).toLocaleDateString()}
              </td>
              <td style={td}>
                <button onClick={() => logoutUser(user.id)} style={logoutBtn}>
                  Logout
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

