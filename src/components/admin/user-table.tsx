"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface UserRow {
  id: string;
  full_name: string;
  latest_weight: number | null;
  target_weight: number | null;
  streak: number;
  last_active: string | null;
}

export function UserTable({ users }: { users: UserRow[] }) {
  const [search, setSearch] = useState("");

  const filtered = users.filter((u) =>
    u.full_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg">👥 Daftar User</h3>
        <Input
          placeholder="Cari user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-64 border-2 border-primary"
        />
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b-2 border-primary text-left">
            <th className="py-3 px-2">Nama</th>
            <th className="py-3 px-2">Berat</th>
            <th className="py-3 px-2">Target</th>
            <th className="py-3 px-2">Streak</th>
            <th className="py-3 px-2">Last Active</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((u) => (
            <tr key={u.id} className="border-b border-gray-100">
              <td className="py-3 px-2">
                <Link href={`/admin/users/${u.id}`} className="font-medium underline decoration-primary hover:text-primary">
                  {u.full_name || "No name"}
                </Link>
              </td>
              <td className="py-3 px-2">{u.latest_weight ? `${u.latest_weight} kg` : "—"}</td>
              <td className="py-3 px-2">{u.target_weight ? `${u.target_weight} kg` : "—"}</td>
              <td className="py-3 px-2">🔥 {u.streak}</td>
              <td className="py-3 px-2">
                {u.last_active ? (
                  <Badge variant="outline" className="bg-green-50 text-green-700">{u.last_active}</Badge>
                ) : (
                  <Badge variant="outline" className="bg-orange-50 text-orange-700">Belum aktif</Badge>
                )}
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={5} className="py-6 text-center text-muted-foreground">Tidak ada user ditemukan.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
