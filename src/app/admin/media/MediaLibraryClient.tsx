"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Loader2, Copy, Check, Upload, RefreshCw } from "lucide-react";
import { toast } from "sonner";

interface MediaItem {
  id: string;
  url: string;
  filename: string;
  folder: string | null;
  size: number | null;
  mimeType: string | null;
  createdAt: string;
}

export default function MediaLibraryClient() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [folder, setFolder] = useState("");

  const fetchMedia = useCallback(async () => {
    setLoading(true);
    try {
      const qs = folder ? `?folder=${encodeURIComponent(folder)}` : "";
      const res = await fetch(`/api/admin/media${qs}`);
      const data = await res.json();
      setMedia(data.media || []);
      setTotal(data.total || 0);
    } catch {
      toast.error("Failed to load media");
    } finally {
      setLoading(false);
    }
  }, [folder]);

  useEffect(() => { fetchMedia(); }, [fetchMedia]);

  const handleUpload = async (files: FileList) => {
    setUploading(true);
    let uploaded = 0;
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder || "general");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      if (res.ok) uploaded++;
    }
    setUploading(false);
    if (uploaded) {
      toast.success(`${uploaded} file(s) uploaded.`);
      fetchMedia();
    }
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
  };

  const folders = Array.from(new Set(media.map((m) => m.folder || "general"))).sort();

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <label className="flex items-center gap-2 btn-primary text-sm py-2.5 px-4 cursor-pointer">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
          {uploading ? "Uploading…" : "Upload Images"}
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => { if (e.target.files) handleUpload(e.target.files); }}
          />
        </label>
        <button onClick={fetchMedia} className="p-2.5 rounded-lg border border-sand/50 hover:bg-cream transition-colors">
          <RefreshCw className="h-4 w-4 text-dark/50" />
        </button>
        <select
          value={folder}
          onChange={(e) => setFolder(e.target.value)}
          className="rounded-lg border border-sand/50 px-3 py-2.5 text-sm focus:outline-none"
        >
          <option value="">All Folders ({total})</option>
          {folders.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
        <span className="text-sm text-dark/40 ml-auto">{media.length} images</span>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 text-gold animate-spin" />
        </div>
      ) : media.length === 0 ? (
        <div className="text-center py-20 text-dark/40">
          <p>No images yet. Upload your first image above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {media.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-xl overflow-hidden bg-sand/20 border border-sand/30 cursor-pointer"
              onClick={() => copyUrl(item.url)}
              title="Click to copy URL"
            >
              <Image
                src={item.url}
                alt={item.filename}
                fill
                className="object-cover"
                unoptimized
                sizes="200px"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 p-2">
                {copied === item.url ? (
                  <Check className="h-5 w-5 text-green-400" />
                ) : (
                  <Copy className="h-5 w-5 text-white" />
                )}
                <p className="text-white text-[10px] text-center leading-tight truncate w-full px-1">
                  {item.filename}
                </p>
                {item.folder && (
                  <span className="text-white/60 text-[9px]">{item.folder}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
