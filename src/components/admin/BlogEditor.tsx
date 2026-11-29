"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import ImageUploader from "@/components/admin/ImageUploader";
import MultiImageUploader from "@/components/admin/MultiImageUploader";

type Post = {
  id?: string;
  title?: string;
  excerpt?: string | null;
  content?: string;
  coverImage?: string | null;
  status?: string;
};

function extractGallery(content: string) {
  const urls: string[] = [];
  const re = /!\[[^\]]*\]\(([^)]+)\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(content))) urls.push(m[1]);
  return urls;
}

function stripGallery(content: string) {
  return content.replace(/\n*!?\[[^\]]*\]\([^)]+\)\n*/g, "\n").trim();
}

function withGallery(text: string, urls: string[]) {
  const photos = urls.map((url) => `![](${url})`).join("\n\n");
  return photos ? `${text.trim()}\n\n${photos}` : text.trim();
}

export default function BlogEditor({ post }: { post?: Post }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState(post?.title || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [body, setBody] = useState(post?.content ? stripGallery(post.content) : "");
  const [coverImage, setCoverImage] = useState(post?.coverImage || "");
  const [gallery, setGallery] = useState<string[]>(post?.content ? extractGallery(post.content) : []);
  const [status, setStatus] = useState(post?.status === "PUBLISHED" ? "PUBLISHED" : "DRAFT");

  const save = async () => {
    if (title.trim().length < 3) {
      toast.error("Title must be at least 3 characters.");
      return;
    }
    if (!body.trim() && gallery.length === 0) {
      toast.error("Write some content or upload photos.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        excerpt: excerpt.trim() || undefined,
        content: withGallery(body, gallery) || title.trim(),
        coverImage: coverImage || undefined,
        status,
      };
      const url = post?.id ? `/api/admin/blog/${post.id}` : "/api/admin/blog";
      const res = await fetch(url, {
        method: post?.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      toast.success(status === "PUBLISHED" ? "Post published." : "Draft saved.");
      router.push("/admin/blog");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <label className="text-sm font-medium text-dark/80 mb-2 block">Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-xl border border-sand/40 bg-white px-4 py-3 text-lg"
          placeholder="Blog post title"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-dark/80 mb-2 block">Short excerpt</label>
        <textarea
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          rows={2}
          className="w-full rounded-xl border border-sand/40 bg-white px-4 py-3 text-sm"
          placeholder="Shown on the blog listing"
        />
      </div>

      <ImageUploader value={coverImage} onChange={setCoverImage} folder="blog" label="Cover photo" />

      <div>
        <label className="text-sm font-medium text-dark/80 mb-2 block">Write your post</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={14}
          className="w-full rounded-xl border border-sand/40 bg-white px-4 py-3 text-sm leading-relaxed"
          placeholder="Write the article here. Upload photos below at the same time — they appear in the post."
        />
      </div>

      <MultiImageUploader
        values={gallery}
        onChange={setGallery}
        folder="blog"
        label="Photos in this post"
      />

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-sand/40 bg-white px-3 py-2.5 text-sm"
        >
          <option value="DRAFT">Save as draft</option>
          <option value="PUBLISHED">Publish</option>
        </select>
        <button type="button" onClick={save} disabled={saving} className="btn-primary text-sm py-2.5 px-5">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving…" : "Save post"}
        </button>
      </div>
    </div>
  );
}
