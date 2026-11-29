"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Save, Loader2, Plus, Trash2 } from "lucide-react";
import ImageUploader from "@/components/admin/ImageUploader";
import MultiImageUploader from "@/components/admin/MultiImageUploader";

interface CustomSection {
  title: string;
  text: string;
  image?: string;
}

interface Props {
  pageSlug: string;
  pageLabel: string;
  pagePath: string;
  initialHero: string;
  initialGallery: string[];
  initialHeading: string;
  initialSubheading: string;
  initialIntro: string;
  initialBodyText: string;
  initialSections: CustomSection[];
}

export default function PagePhotoEditor({
  pageSlug,
  pageLabel,
  pagePath,
  initialHero,
  initialGallery,
  initialHeading,
  initialSubheading,
  initialIntro,
  initialBodyText,
  initialSections,
}: Props) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<"content" | "photos" | "sections">("content");

  const [heroImage, setHeroImage] = useState(initialHero);
  const [galleryImages, setGalleryImages] = useState<string[]>(initialGallery);
  const [heading, setHeading] = useState(initialHeading);
  const [subheading, setSubheading] = useState(initialSubheading);
  const [intro, setIntro] = useState(initialIntro);
  const [bodyText, setBodyText] = useState(initialBodyText);
  const [sections, setSections] = useState<CustomSection[]>(initialSections);

  const addSection = () =>
    setSections((s) => [...s, { title: "", text: "", image: "" }]);

  const removeSection = (i: number) =>
    setSections((s) => s.filter((_, idx) => idx !== i));

  const updateSection = (i: number, field: keyof CustomSection, val: string) =>
    setSections((s) =>
      s.map((sec, idx) => (idx === i ? { ...sec, [field]: val } : sec))
    );

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/page-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageSlug,
          heroImage,
          galleryImages,
          heading,
          subheading,
          intro,
          bodyText,
          customSections: sections,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      toast.success("Page content saved! Refresh the page to see changes.");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: "content", label: "Text & Content" },
    { id: "photos",  label: "Hero & Gallery" },
    { id: "sections", label: "Custom Sections" },
  ];

  return (
    <div className="max-w-3xl space-y-6">
      {/* Page info bar */}
      <div className="bg-cream rounded-xl border border-sand/30 p-4 flex items-center justify-between">
        <div>
          <p className="font-semibold text-forest">{pageLabel}</p>
          <p className="text-xs text-dark/40">{pagePath}</p>
        </div>
        <a href={pagePath} target="_blank" rel="noopener noreferrer" className="text-xs text-gold hover:underline">
          View live page →
        </a>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-sand/30">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            className={`px-5 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              tab === t.id
                ? "border-gold text-forest"
                : "border-transparent text-dark/50 hover:text-forest"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Tab: Text & Content ───────────────────────────────── */}
      {tab === "content" && (
        <div className="bg-white rounded-xl border border-sand/30 p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-forest mb-1">
              Page Heading
            </label>
            <p className="text-xs text-dark/40 mb-2">
              Replaces the main H1 title shown on the page.
            </p>
            <input
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              placeholder="e.g. Everest Region"
              className="w-full rounded-lg border border-sand/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-forest mb-1">
              Subheading / Tagline
            </label>
            <p className="text-xs text-dark/40 mb-2">
              The sentence below the main heading in the hero banner.
            </p>
            <input
              value={subheading}
              onChange={(e) => setSubheading(e.target.value)}
              placeholder="e.g. The world's most iconic trekking region…"
              className="w-full rounded-lg border border-sand/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-forest mb-1">
              Intro / Description Paragraph
            </label>
            <p className="text-xs text-dark/40 mb-2">
              The opening paragraph shown below the hero on listing pages.
            </p>
            <textarea
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
              rows={4}
              placeholder="Write a detailed intro for this page…"
              className="w-full rounded-lg border border-sand/50 px-4 py-2.5 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-gold/50"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-forest mb-1">
              Body Text
            </label>
            <p className="text-xs text-dark/40 mb-2">
              Additional body content (shown on pages like About Us, Contact, etc.)
            </p>
            <textarea
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              rows={6}
              placeholder="Write additional page content here…"
              className="w-full rounded-lg border border-sand/50 px-4 py-2.5 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-gold/50"
            />
          </div>
        </div>
      )}

      {/* ── Tab: Hero & Gallery ───────────────────────────────── */}
      {tab === "photos" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-sand/30 p-6">
            <h2 className="font-heading text-lg font-semibold text-forest mb-1">
              Hero / Banner Image
            </h2>
            <p className="text-sm text-dark/50 mb-5">
              Replaces the default hero image. Recommended: 1600 × 900px or wider.
            </p>
            <ImageUploader
              value={heroImage}
              onChange={setHeroImage}
              folder={`pages/${pageSlug}`}
              label=""
              aspectRatio="aspect-[16/7]"
            />
          </div>

          <div className="bg-white rounded-xl border border-sand/30 p-6">
            <h2 className="font-heading text-lg font-semibold text-forest mb-1">
              Photo Gallery
            </h2>
            <p className="text-sm text-dark/50 mb-5">
              Extra photos shown in a gallery section on this page. Up to 20 images.
            </p>
            <MultiImageUploader
              values={galleryImages}
              onChange={setGalleryImages}
              folder={`pages/${pageSlug}`}
              label=""
              max={20}
            />
          </div>
        </div>
      )}

      {/* ── Tab: Custom Sections ─────────────────────────────── */}
      {tab === "sections" && (
        <div className="space-y-5">
          <p className="text-sm text-dark/60">
            Add extra content sections (title + text + optional image) that appear below the main content on this page.
          </p>

          {sections.map((sec, i) => (
            <div key={i} className="bg-white rounded-xl border border-sand/30 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-forest">Section {i + 1}</span>
                <button
                  type="button"
                  onClick={() => removeSection(i)}
                  className="text-red-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div>
                <label className="block text-xs font-medium text-dark/60 mb-1">Section Title</label>
                <input
                  value={sec.title}
                  onChange={(e) => updateSection(i, "title", e.target.value)}
                  placeholder="e.g. Why Visit This Region"
                  className="w-full rounded-lg border border-sand/50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-dark/60 mb-1">Section Text</label>
                <textarea
                  value={sec.text}
                  onChange={(e) => updateSection(i, "text", e.target.value)}
                  rows={4}
                  placeholder="Write section content…"
                  className="w-full rounded-lg border border-sand/50 px-3 py-2.5 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-gold/50"
                />
              </div>
              <ImageUploader
                value={sec.image || ""}
                onChange={(url) => updateSection(i, "image", url)}
                folder={`pages/${pageSlug}`}
                label="Section Image (optional)"
                aspectRatio="aspect-video"
              />
            </div>
          ))}

          <button
            type="button"
            onClick={addSection}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed border-sand/50 hover:border-gold hover:bg-gold/5 text-sm text-dark/50 hover:text-forest transition-colors"
          >
            <Plus className="h-4 w-4" /> Add Section
          </button>
        </div>
      )}

      {/* Save button — always visible */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary py-3 px-8 flex items-center gap-2 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving…" : "Save All Changes"}
        </button>
        <a href={pagePath} target="_blank" className="btn-secondary py-3 px-6 text-sm">
          Preview Page
        </a>
      </div>
    </div>
  );
}
