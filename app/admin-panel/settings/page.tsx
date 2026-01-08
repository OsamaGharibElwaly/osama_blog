// src/app/admin-panel/settings/page.tsx
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import PanelNavbar from "@/components/PanelNavbar";

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") redirect("/login");

  return (
    <div className="min-h-screen bg-gray-900 text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-6">
        <PanelNavbar page="settings" />
      </aside>

      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-8">Settings</h1>
        <div className="bg-gray-800 rounded-xl p-8">
          <p className="text-gray-300">Blog settings, theme, SEO, and more coming soon...</p>
        </div>
      </main>
    </div>
  );
}