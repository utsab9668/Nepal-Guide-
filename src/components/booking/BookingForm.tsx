"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { LogIn, UserPlus, CheckCircle } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface Props {
  packageId: string;
  packageTitle: string;
  price: number;
}

export default function BookingForm({ packageId, packageTitle, price }: Props) {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const callbackUrl = encodeURIComponent(pathname);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "",
    travellers: 1,
    startDate: "",
    specialRequests: "",
  });

  // Pre-fill from session once loaded
  useEffect(() => {
    if (session?.user) {
      setForm((f) => ({
        ...f,
        fullName: f.fullName || session.user.name || "",
        email: f.email || session.user.email || "",
      }));
    }
  }, [session]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, packageId, travellers: Number(form.travellers) }),
      });
      const data = await res.json();
      if (res.status === 401) {
        toast.error("Please sign in to book.");
        return;
      }
      if (!res.ok) throw new Error(data.error || "Failed to submit booking");
      setReference(data.reference);
      setSubmitted(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ── Loading skeleton ───────────────────────────────────────────────────────
  if (status === "loading") {
    return (
      <div className="space-y-3 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-10 bg-sand/30 rounded-lg" />
        ))}
      </div>
    );
  }

  // ── Not logged in ──────────────────────────────────────────────────────────
  if (!session?.user) {
    return (
      <div className="text-center py-2">
        <div className="w-14 h-14 rounded-full bg-forest/10 flex items-center justify-center mx-auto mb-4">
          <LogIn className="h-6 w-6 text-forest" />
        </div>
        <h3 className="font-heading text-lg font-semibold text-forest mb-2">
          Sign in to Book
        </h3>
        <p className="text-sm text-dark/60 mb-6">
          Create a free account or sign in to request a booking for{" "}
          <span className="font-medium text-forest">{packageTitle}</span>.
        </p>
        <div className="space-y-3">
          <Link
            href={`/login?callbackUrl=${callbackUrl}`}
            className="flex items-center justify-center gap-2 w-full btn-primary py-3"
          >
            <LogIn className="h-4 w-4" />
            Sign In
          </Link>
          <Link
            href={`/register?callbackUrl=${callbackUrl}`}
            className="flex items-center justify-center gap-2 w-full btn-secondary py-3"
          >
            <UserPlus className="h-4 w-4" />
            Create Free Account
          </Link>
        </div>
        <p className="text-xs text-dark/40 mt-4">No credit card required</p>
      </div>
    );
  }

  // ── Success state ──────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="text-center py-4">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="font-heading text-xl font-bold text-forest mb-2">
          Booking Requested!
        </h3>
        <p className="text-sm text-dark/60 mb-3">
          Your reference number is:
        </p>
        <p className="font-mono text-lg font-bold text-gold bg-gold/10 rounded-lg py-2 px-4 inline-block mb-4">
          {reference}
        </p>
        <p className="text-sm text-dark/60">
          We&apos;ll contact you at{" "}
          <strong>{form.email}</strong> within 24 hours to confirm details.
        </p>
      </div>
    );
  }

  // ── Booking form ───────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Signed in as */}
      <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2 text-xs text-green-700">
        <CheckCircle className="h-3.5 w-3.5 shrink-0" />
        Booking as <strong>{session.user.name || session.user.email}</strong>
      </div>

      <div>
        <label className="block text-xs font-medium text-dark/70 mb-1">Full Name *</label>
        <input
          required
          type="text"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          className="w-full rounded-lg border border-sand/50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
          placeholder="John Doe"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-dark/70 mb-1">Email *</label>
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full rounded-lg border border-sand/50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
          placeholder="john@example.com"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-dark/70 mb-1">Phone *</label>
        <input
          required
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full rounded-lg border border-sand/50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
          placeholder="+1 234 567 8900"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-dark/70 mb-1">Country</label>
        <input
          type="text"
          value={form.country}
          onChange={(e) => setForm({ ...form, country: e.target.value })}
          className="w-full rounded-lg border border-sand/50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
          placeholder="United States"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-dark/70 mb-1">Travellers</label>
          <input
            type="number"
            min={1}
            max={20}
            value={form.travellers}
            onChange={(e) => setForm({ ...form, travellers: Number(e.target.value) })}
            className="w-full rounded-lg border border-sand/50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-dark/70 mb-1">Start Date</label>
          <input
            type="date"
            value={form.startDate}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            className="w-full rounded-lg border border-sand/50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-dark/70 mb-1">Special Requests</label>
        <textarea
          value={form.specialRequests}
          onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
          rows={3}
          className="w-full rounded-lg border border-sand/50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
          placeholder="Dietary requirements, fitness level, group type…"
        />
      </div>

      <div className="pt-2 border-t border-sand/30">
        <p className="text-sm text-dark/60 mb-3">
          Estimated total:{" "}
          <strong className="text-forest">
            {formatPrice(price * form.travellers)}
          </strong>
        </p>
        <button
          type="submit"
          disabled={loading}
          className="w-full btn-primary py-3 disabled:opacity-60"
        >
          {loading ? "Submitting…" : "Request Booking"}
        </button>
        <p className="text-[11px] text-dark/40 text-center mt-2">
          No payment required now. We&apos;ll confirm details with you.
        </p>
      </div>
    </form>
  );
}
