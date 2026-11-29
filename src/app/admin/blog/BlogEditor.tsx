"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Save, Eye, Bold, Italic, List, Heading2, Heading3,
  Image as ImageIcon, Link as LinkIcon, Loader2, FileText,
} from "lucide-react";
import ImageUploader from "@/components/admin/ImageUploader";

interface Post {
  id?: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  status: "DRAFT" | "PUBLISHED";
  seoTitle: string;
  seoDescription: string;
}

interface Props {
  initialData?: Partial<Post> & { id?: string };
}

export default function BlogEditor({ initialData }: Props) {
  const router = useRouter();
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const inlineFileRef = useRef<HTMLInputElement>(null);

  const [saving, setSaving] = useState(false);
  const [inlineUploading, setInlineUploading] = useState(false);
  const [tab, setTab] = useState<"write" | "preview">("write");

  const [title, setTitle] = useState(initialData?.title || "");
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [coverImage, setCoverImage] = useState(initialData?.coverImage || "");
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">(
    (initialData?.status as any) || "DRAFT"
  );
  const [seoTitle, setSeoTitle] = useState(initialData?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(initialData?.seoDescription || "");
  const [postId, setPostId] = useState(initialData?.id);

  // ── Markdown toolbar helpers ─────────────────────────────────────────────
  const insertAtCursor = useCallback((before: string, after = "", placeholder = "text") => {
    const ta = contentRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = ta.value.slice(start, end) || placeholder;
    const inserted = `${before}${selected}${after}`;
    const next = ta.value.slice(0, start) + inserted + ta.value.slice(end);
    setContent(next);
    // Restore focus + cursor
    requestAnimationFrame(() => {
      ta.focus();
      const cursor = start + before.length + selected.length + after.length;
      ta.setSelectionRange(cursor, cursor);
    });
  }, []);

  const insertLinePrefix = useCallback((prefix: string) => {
    const ta = contentRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const lineStart = ta.value.lastIndexOf("\n", start - 1) + 1;
    const next = ta.value.slice(0, lineStart) + prefix + ta.value.slice(lineStart);
    setContent(next);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(start + prefix.length, start + prefix.length);
    });
  }, []);

  // ── Inline image upload ──────────────────────────────────────────────────
  const handleInlineImageFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) { toast.error("Images only."); return; }
    setInlineUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "blog");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      const md = `\n\n![image](${data.url})\n\n`;
      const ta = contentRef.current;
      if (ta) {
        const pos = ta.selectionStart;
        const next = ta.value.slice(0, pos) + md + ta.value.slice(pos);
        setContent(next);
      }
      toast.success("Image inserted into post.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setInlineUploading(false);
      if (inlineFileRef.current) inlineFileRef.current.value = "";
    }
  }, []);

  // ── Save / publish ───────────────────────────────────────────────────────
  const handleSave = async (saveStatus: "DRAFT" | "PUBLISHED") => {
    if (!title.trim()) { toast.error("Title is required."); return; }
    if (!content.trim()) { toast.error("Content is required."); return; }

    setSaving(true);
    const payload = { title, excerpt, content, coverImage, status: saveStatus, seoTitle, seoDescription };

    try {
      let res: Response;
      if (postId) {
        res = await fetch(`/api/admin/blog/${postId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch("/api/admin/blog", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.detail || "Save failed");

      toast.success(saveStatus === "PUBLISHED" ? "Post published!" : "Draft saved.");
      setStatus(saveStatus);

      if (!postId && data.post?.id) {
        setPostId(data.post.id);
        router.replace(`/admin/blog/${data.post.id}`);
      } else {
        router.refresh();
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  // ── Minimal markdown preview ─────────────────────────────────────────────
  const renderPreview = (md: string) =>
    md
      .replace(/^### (.+)$/gm, "<h3 style='font-size:1.2rem;font-weight:600;margin:1.2rem 0 .4rem'>$1</h3>")
      .replace(/^## (.+)$/gm, "<h2 style='font-size:1.5rem;font-weight:700;margin:1.5rem 0 .5rem'>$1</h2>")
      .replace(/^# (.+)$/gm, "<h1 style='font-size:1.8rem;font-weight:700;margin:1.8rem 0 .6rem'>$1</h1>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/_(.+?)_/g, "<em>$1</em>")
      .replace(/^- (.+)$/gm, "<li style='margin-left:1.2rem;list-style:disc'>$1</li>")
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, "<img src='$2' alt='$1' style='width:100%;border-radius:.75rem;margin:1rem 0;max-height:400px;object-fit:cover' />")
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "<a href='$2' style='color:#C69A55;text-decoration:underline'>$1</a>")
      .replace(/\n\n/g, "<br/><br/>")
      .replace(/\n/g, "<br/>");

  return (
    <div className="flex gap-8 items-start">
      {/* ── Main editor ───────────────────────────────────── */}
      <div className="flex-1 min-w-0 space-y-5">

        {/* Title */}
        <div>
          <label className="block text-xs font-semibold text-dark/50 uppercase tracking-wider mb-2">
            Title *
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Write a compelling title…"
            className="w-full text-2xl font-heading font-bold text-forest rounded-xl border-2 border-sand/40 px-5 py-3 focus:outline-none focus:border-gold bg-white"
          />
        </div>

        {/* Excerpt */}
        <div>
          <label className="block text-xs font-semibold text-dark/50 uppercase tracking-wider mb-2">
            Excerpt <span className="font-normal normal-case">(short summary for listings)</span>
          </label>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            rows={2}
            placeholder="One or two sentences shown on the blog listing page…"
            className="w-full rounded-xl border border-sand/40 px-4 py-3 text-sm bg-white resize-none focus:outline-none focus:border-gold"
          />
        </div>

        {/* Cover image */}
        <div>
          <label className="block text-xs font-semibold text-dark/50 uppercase tracking-wider mb-2">
            Cover Image
          </label>
          <ImageUploader
            value={coverImage}
            onChange={setCoverImage}
            folder="blog"
            label=""
            aspectRatio="aspect-[16/7]"
          />
        </div>

        {/* Content editor */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-dark/50 uppercase tracking-wider">
              Content *
            </label>
            <div className="flex border border-sand/40 rounded-lg overflow-hidden text-xs">
              <button
                type="button"
                onClick={() => setTab("write")}
                className={`px-4 py-1.5 font-medium transition-colors ${tab === "write" ? "bg-forest text-white" : "bg-white text-dark/50 hover:bg-cream"}`}
              >
                Write
              </button>
              <button
                type="button"
                onClick={() => setTab("preview")}
                className={`px-4 py-1.5 font-medium transition-colors ${tab === "preview" ? "bg-forest text-white" : "bg-white text-dark/50 hover:bg-cream"}`}
              >
                Preview
              </button>
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex items-center gap-0.5 px-3 py-2 bg-cream border border-b-0 border-sand/40 rounded-t-xl flex-wrap">
            <button type="button" title="Bold" onClick={() => insertAtCursor("**", "**")} className="p-1.5 rounded hover:bg-sand/60 text-dark/60 hover:text-forest">
              <Bold className="h-4 w-4" />
            </button>
            <button type="button" title="Italic" onClick={() => insertAtCursor("_", "_")} className="p-1.5 rounded hover:bg-sand/60 text-dark/60 hover:text-forest">
              <Italic className="h-4 w-4" />
            </button>
            <button type="button" title="Heading 2" onClick={() => insertLinePrefix("## ")} className="p-1.5 rounded hover:bg-sand/60 text-dark/60 hover:text-forest">
              <Heading2 className="h-4 w-4" />
            </button>
            <button type="button" title="Heading 3" onClick={() => insertLinePrefix("### ")} className="p-1.5 rounded hover:bg-sand/60 text-dark/60 hover:text-forest">
              <Heading3 className="h-4 w-4" />
            </button>
            <button type="button" title="Bullet list" onClick={() => insertLinePrefix("- ")} className="p-1.5 rounded hover:bg-sand/60 text-dark/60 hover:text-forest">
              <List className="h-4 w-4" />
            </button>
            <div className="w-px h-4 bg-sand/60 mx-1" />
            {/* Inline image */}
            <button
              type="button"
              title="Insert image"
              onClick={() => inlineFileRef.current?.click()}
              disabled={inlineUploading}
              className="p-1.5 rounded hover:bg-sand/60 text-dark/60 hover:text-forest disabled:opacity-40"
            >
              {inlineUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImageIcon className="h-4 w-4" />}
            </button>
            <input
              ref={inlineFileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => { if (e.target.files?.[0]) handleInlineImageFile(e.target.files[0]); }}
            />
            {/* Link */}
            <button
              type="button"
              title="Insert link"
              onClick={() => {
                const url = prompt("Enter URL (e.g. https://example.com):");
                if (!url) return;
                const text = prompt("Link text:") || "click here";
                insertAtCursor(`[${text}](`, ")", url);
              }}
              className="p-1.5 rounded hover:bg-sand/60 text-dark/60 hover:text-forest"
            >
              <LinkIcon className="h-4 w-4" />
            </button>
            <span className="ml-auto text-xs text-dark/30 pr-1">Markdown</span>
          </div>

          {tab === "write" ? (
            <textarea
              ref={contentRef}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={24}
              placeholder={`Start writing your post here…\n\n## Add a heading\n\nWrite a paragraph. Use **bold** and _italic_ for emphasis.\n\n- Bullet point one\n- Bullet point two\n\nClick the image icon in the toolbar to upload a photo inline.`}
              className="w-full border border-sand/40 rounded-b-xl px-5 py-4 text-sm font-mono leading-relaxed resize-y bg-white focus:outline-none focus:border-gold min-h-[480px]"
              autoComplete="off"
              spellCheck
            />
          ) : (
            <div
              className="w-full border border-sand/40 rounded-b-xl px-6 py-5 min-h-[480px] text-dark/80 leading-relaxed bg-white overflow-auto"
              dangerouslySetInnerHTML={{
                __html: content
                  ? renderPreview(content)
                  : "<p style='color:#999'>Nothing to preview yet.</p>",
              }}
            />
          )}

          <p className="text-xs text-dark/30 mt-1">
            {content.length} characters &bull; ~{Math.ceil(content.split(/\s+/).length / 200)} min read
          </p>
        </div>

        {/* SEO */}
        <details className="bg-cream rounded-xl border border-sand/30">
          <summary className="px-5 py-3 text-sm font-semibold text-forest cursor-pointer list-none flex items-center justify-between">
            SEO Settings <span className="text-xs font-normal text-dark/40">optional</span>
          </summary>
          <div className="px-5 pb-5 space-y-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-dark/60 mb-1">SEO Title</label>
              <input
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Defaults to post title"
                className="w-full rounded-lg border border-sand/50 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-dark/60 mb-1">Meta Description</label>
              <textarea
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                rows={2}
                placeholder="Defaults to excerpt"
                className="w-full rounded-lg border border-sand/50 px-3 py-2 text-sm bg-white resize-none focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
          </div>
        </details>
      </div>

      {/* ── Sidebar ───────────────────────────────────────── */}
      <div className="w-56 shrink-0 sticky top-6 space-y-4">
        <div className="bg-white rounded-xl border border-sand/30 p-5 space-y-3">
          <h3 className="font-semibold text-forest text-sm">Publish</h3>

          <div className="flex items-center gap-2 text-sm">
            <FileText className="h-4 w-4 text-dark/40" />
            <span className={`font-medium ${status === "PUBLISHED" ? "text-green-600" : "text-amber-600"}`}>
              {status}
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleSave("DRAFT")}
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 btn-secondary py-2.5 text-sm disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
            Save Draft
          </button>

          <button
            type="button"
            onClick={() => handleSave("PUBLISHED")}
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 btn-primary py-2.5 text-sm disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Eye className="h-3.5 w-3.5" />}
            Publish
          </button>
        </div>

        <div className="bg-cream rounded-xl border border-sand/30 p-4">
          <p className="text-xs font-semibold text-forest uppercase tracking-wider mb-3">Tips</p>
          <ul className="space-y-1.5 text-xs text-dark/50">
            <li><code className="bg-white px-1 rounded">**bold**</code></li>
            <li><code className="bg-white px-1 rounded">_italic_</code></li>
            <li><code className="bg-white px-1 rounded">## Heading</code></li>
            <li><code className="bg-white px-1 rounded">- list item</code></li>
            <li>Click 🖼 to insert a photo</li>
            <li>Click 🔗 to insert a link</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
