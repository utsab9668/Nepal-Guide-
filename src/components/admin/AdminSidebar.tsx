"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Package,
  MapPin,
  CalendarCheck,
  MessageSquare,
  Users,
  FileText,
  Images,
  Image as ImageIcon,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronDown,
  Mountain,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { href: "/admin/dashboard",    label: "Dashboard",    icon: LayoutDashboard },
  { href: "/admin/packages",     label: "Packages",     icon: Package },
  { href: "/admin/climbing",     label: "Peak Climbing",icon: Mountain },
  { href: "/admin/destinations", label: "Destinations", icon: MapPin },
  { href: "/admin/bookings",     label: "Bookings",     icon: CalendarCheck },
  { href: "/admin/enquiries",    label: "Enquiries",    icon: MessageSquare },
  { href: "/admin/customers",    label: "Customers",    icon: Users },
];

const contentItems = [
  { href: "/admin/blog",         label: "Blog Posts",   icon: FileText },
  { href: "/admin/page-photos",  label: "Page Editor",  icon: ImageIcon },
  { href: "/admin/media",        label: "Media Library",icon: Images },
];

const otherItems = [
  { href: "/admin/settings",     label: "Settings",     icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [contentOpen, setContentOpen] = useState(
    contentItems.some((i) => pathname.startsWith(i.href))
  );

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-forest-dark text-white flex flex-col z-50 overflow-y-auto">
      {/* Logo */}
      <div className="p-4 border-b border-white/10 shrink-0">
        <Link href="/admin/dashboard" className="flex items-center">
          <Image
            src="/images/nepal-guide-logo-high-resolution.png"
            alt="Nepal Guide Admin"
            width={180}
            height={68}
            className="h-14 w-auto bg-white rounded-lg px-2 py-1"
          />
        </Link>
        <span className="text-[9px] uppercase tracking-widest text-sand mt-1 block pl-1">Admin Panel</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                active ? "bg-gold text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}

        {/* Content section */}
        <div className="pt-3">
          <button
            onClick={() => setContentOpen(!contentOpen)}
            className="w-full flex items-center justify-between px-3 py-2 text-xs text-white/40 uppercase tracking-widest hover:text-white/60 transition-colors"
          >
            <span>Content</span>
            <ChevronDown className={cn("h-3 w-3 transition-transform", contentOpen && "rotate-180")} />
          </button>
          {contentOpen && (
            <div className="mt-0.5 space-y-0.5">
              {contentItems.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      active ? "bg-gold text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Other */}
        <div className="pt-3">
          <div className="px-3 py-2 text-xs text-white/40 uppercase tracking-widest">Other</div>
          {otherItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  active ? "bg-gold text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/10 space-y-1 shrink-0">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          View Website
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
