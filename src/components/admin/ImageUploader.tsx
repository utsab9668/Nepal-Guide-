"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { Upload, X, Loader2, ImageIcon } from "lucide-react";
import { toast } from "sonner";

interface Props {
  value: string;          // current image URL
  onChange: (url: string) => void;
  folder?: string;        // upload subfolder, e.g. "blog", "pages"
  label?: string;
  aspectRatio?: string;   // tailwind aspect class, e.g. "aspect-video"
}

export default function ImageUploader({
  value,
  onChange,
  folder = "general",
  label = "Cover Image",
  aspectRatio = "aspect-video",
}: Props) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const upload = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image must be under 10 MB.");
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      onChange(data.url);
      toast.success("Image uploaded.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }, [folder, onChange]);

  const handleFiles = (files: FileList | null) => {
    if (files?.[0]) upload(files[0]);
  };

  return (
    <div>
      {label && <p className="text-sm font-medium text-dark/80 mb-2">{label}</p>}

      {value ? (
        <div className="relative group">
          <div className={`relative ${aspectRatio} rounded-xl overflow-hidden bg-sand/20 border border-sand/40`}>
            <Image src={value} alt="Uploaded" fill className="object-cover" unoptimized />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="bg-white text-dark text-xs font-semibold px-3 py-2 rounded-lg hover:bg-cream transition-colors flex items-center gap-1.5"
              >
                <Upload className="h-3.5 w-3.5" /> Replace
              </button>
              <button
                type="button"
                onClick={() => onChange("")}
                className="bg-red-500 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center gap-1.5"
              >
                <X className="h-3.5 w-3.5" /> Remove
              </button>
            </div>
          </div>
          <p className="text-xs text-dark/40 mt-1 truncate">{value}</p>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFiles(e.dataTransfer.files);
          }}
          className={`${aspectRatio} border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${
            dragOver ? "border-gold bg-gold/5" : "border-sand/50 hover:border-gold hover:bg-gold/5"
          }`}
        >
          {uploading ? (
            <Loader2 className="h-7 w-7 text-gold animate-spin" />
          ) : (
            <>
              <ImageIcon className="h-8 w-8 text-dark/30" />
              <p className="text-sm text-dark/50 text-center px-4">
                <span className="font-medium text-gold">Click to upload</span> or drag & drop
              </p>
              <p className="text-xs text-dark/30">PNG, JPG, WebP — max 10 MB</p>
            </>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
