"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

export default function NewClimbingRegionPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [heroImage, setHeroImage] = useState("");
  const [bestSeason, setBestSeason] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setError("");
    try {
      const r = await fetch("/api/admin/climbing-regions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, shortDescription: shortDesc, heroImage, bestSeason, isPublished }),
      });
      if (!r.ok) throw new Error(await r.text());
      router.push("/admin/climbing");
    } catch (e: any) {
      setError(e?.message || "Failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-6 flex items-center gap-4">
          <Link href="/admin/climbing" className="text-dark/40 hover:text-forest"><ArrowLeft className="h-5 w-5" /></Link>
          <h1 className="font-heading text-2xl font-bold text-forest">Add Climbing Region</h1>
        </div>
        <form onSubmit={handleSave} className="max-w-lg space-y-4">
          {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>}
          <div>
            <label className="block text-xs font-semibold text-dark/50 uppercase tracking-wider mb-1.5">Region Name *</label>
            <input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Everest Region" className="input w-full" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-dark/50 uppercase tracking-wider mb-1.5">Short Description</label>
            <textarea rows={3} value={shortDesc} onChange={e => setShortDesc(e.target.value)} className="input w-full resize-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-dark/50 uppercase tracking-wider mb-1.5">Hero Image URL</label>
            <input value={heroImage} onChange={e => setHeroImage(e.target.value)} placeholder="https://..." className="input w-full" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-dark/50 uppercase tracking-wider mb-1.5">Best Season</label>
            <input value={bestSeason} onChange={e => setBestSeason(e.target.value)} placeholder="e.g. Mar–May, Sep–Nov" className="input w-full" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={isPublished} onChange={e => setIsPublished(e.target.checked)} />
            <span className="text-sm">Published</span>
          </label>
          <button type="submit" disabled={saving || !name} className="btn-primary flex items-center gap-2 disabled:opacity-60">
            {saving ? <span className="animate-spin h-4 w-4 rounded-full border-2 border-white border-t-transparent" /> : <Save className="h-4 w-4" />}
            {saving ? "Saving…" : "Create Region"}
          </button>
        </form>
      </main>
    </div>
  );
}
