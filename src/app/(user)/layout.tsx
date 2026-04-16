import { UserNav } from "@/components/user-nav";

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <UserNav />
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}
