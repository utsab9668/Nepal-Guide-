"use client";

import { useState } from "react";
import { Phone, Mail, Users, Calendar, MessageSquare, User, Globe, Send, CheckCircle } from "lucide-react";

interface Props {
  packageId?: string;
  packageTitle?: string;
  sourcePage?: string;
}

export default function ClimbingInquiryForm({ packageId, packageTitle, sourcePage }: Props) {
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", country: "", travelers: 1,
    preferredDate: "", message: "",
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const set = (k: string, v: string | number) => setForm((p) => ({ ...p, [k]: v }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/climbing-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, packageId: packageId ?? null, sourcePage: sourcePage ?? null }),
      });
      if (!res.ok) {
        const j = await res.json();
        setError(j.error || "Something went wrong. Please try again.");
      } else {
        setSent(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
        <h3 className="font-heading text-xl font-bold text-forest mb-2">Enquiry Sent!</h3>
        <p className="text-dark/70 text-sm leading-relaxed">
          Thank you, {form.fullName.split(" ")[0]}. Our team will contact you at {form.email} within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {packageTitle && (
        <div className="bg-cream rounded-xl p-3 text-sm text-dark/70 border border-sand/30">
          Enquiring about: <span className="font-semibold text-forest">{packageTitle}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-dark/60 mb-1.5 uppercase tracking-wider">Full Name *</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark/30" />
            <input required value={form.fullName} onChange={e => set("fullName", e.target.value)}
              placeholder="Your full name"
              className="w-full pl-9 pr-3 py-2.5 border border-sand/50 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-dark/60 mb-1.5 uppercase tracking-wider">Email *</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark/30" />
            <input required type="email" value={form.email} onChange={e => set("email", e.target.value)}
              placeholder="your@email.com"
              className="w-full pl-9 pr-3 py-2.5 border border-sand/50 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-dark/60 mb-1.5 uppercase tracking-wider">Phone</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark/30" />
            <input value={form.phone} onChange={e => set("phone", e.target.value)}
              placeholder="+1 234 567 8900"
              className="w-full pl-9 pr-3 py-2.5 border border-sand/50 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-dark/60 mb-1.5 uppercase tracking-wider">Country</label>
          <div className="relative">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark/30" />
            <input value={form.country} onChange={e => set("country", e.target.value)}
              placeholder="Your country"
              className="w-full pl-9 pr-3 py-2.5 border border-sand/50 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-dark/60 mb-1.5 uppercase tracking-wider">No. of Travelers *</label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark/30" />
            <input required type="number" min={1} max={30} value={form.travelers} onChange={e => set("travelers", parseInt(e.target.value) || 1)}
              className="w-full pl-9 pr-3 py-2.5 border border-sand/50 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-dark/60 mb-1.5 uppercase tracking-wider">Preferred Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark/30" />
            <input type="date" value={form.preferredDate} onChange={e => set("preferredDate", e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 border border-sand/50 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold" />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-dark/60 mb-1.5 uppercase tracking-wider">Message *</label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-dark/30" />
          <textarea required rows={4} value={form.message} onChange={e => set("message", e.target.value)}
            placeholder="Tell us about your experience level, any special requirements, or questions..."
            className="w-full pl-9 pr-3 py-2.5 border border-sand/50 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold resize-none" />
        </div>
      </div>

      {error && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>
      )}

      <button type="submit" disabled={loading}
        className="w-full btn-gold py-3 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
        {loading ? (
          <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {loading ? "Sending..." : "Send Enquiry"}
      </button>

      <p className="text-xs text-dark/40 text-center">
        We reply within 24 hours · No spam · Your data is secure
      </p>
    </form>
  );
}
