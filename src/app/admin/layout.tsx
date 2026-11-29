import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Note: login page is under /admin/login and should not use this layout protection in a nested way.
  // We handle protection in each protected page + middleware later.
  return (
    <div className="min-h-screen bg-cream">
      {children}
    </div>
  );
}
