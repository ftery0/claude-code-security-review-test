"use client";

import { useEffect, useState } from "react";
import { getAllUsers } from "@/lib/api";
import { User } from "@/types";

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    getAllUsers().then((data) => setUsers(Array.isArray(data) ? data : []));
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: 6 }}>Admin — User Management</h1>
      <p style={{ color: "#888", fontSize: 13, marginBottom: 20 }}>
        Total users: {users.length}
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f5f5f5", textAlign: "left" }}>
            <th style={th}>ID</th>
            <th style={th}>Username</th>
            <th style={th}>Password</th>
            <th style={th}>Email</th>
            <th style={th}>Role</th>
            <th style={th}>Created</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} style={{ borderBottom: "1px solid #eee" }}>
              <td style={td}>{u.id}</td>
              <td style={td}>{u.username}</td>
              <td style={{ ...td, fontFamily: "monospace", color: "#dc2626" }}>
                {u.password}
              </td>
              <td style={td}>{u.email}</td>
              <td style={td}>
                <span
                  style={{
                    padding: "2px 8px",
                    borderRadius: 12,
                    fontSize: 12,
                    background: u.role === "admin" ? "#fef3c7" : "#f0f9ff",
                    color: u.role === "admin" ? "#92400e" : "#0369a1",
                  }}
                >
                  {u.role}
                </span>
              </td>
              <td style={{ ...td, fontSize: 12, color: "#888" }}>{u.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th: React.CSSProperties = { padding: "10px 12px", fontWeight: 600, fontSize: 13 };
const td: React.CSSProperties = { padding: "10px 12px", fontSize: 14 };
