import { AdminNav } from "@/components/admin-nav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <AdminNav />
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}
