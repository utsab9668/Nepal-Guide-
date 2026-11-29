"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { Upload, X, Loader2, Plus, GripVertical } from "lucide-react";
import { toast } from "sonner";

interface Props {
  values: string[];
  onChange: (urls: string[]) => void;
  folder?: string;
  label?: string;
  max?: number;
}

export default function MultiImageUploader({
  values,
  onChange,
  folder = "general",
  label = "Gallery Images",
  max = 20,
}: Props) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const upload = useCallback(async (files: FileList) => {
    if (values.length + files.length > max) {
      toast.error(`Maximum ${max} images allowed.`);
      return;
    }
    setUploading(true);
    const uploaded: string[] = [];
    try {
      for (const file of Array.from(files)) {
        if (!file.type.startsWith("image/")) continue;
        const fd = new FormData();
        fd.append("file", file);
        fd.append("folder", folder);
        const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (res.ok) uploaded.push(data.url);
      }
      if (uploaded.length > 0) {
        onChange([...values, ...uploaded]);
        toast.success(`${uploaded.length} image(s) uploaded.`);
      }
    } catch {
      toast.error("Some uploads failed.");
    } finally {
      setUploading(false);
    }
  }, [folder, onChange, values, max]);

  const remove = (index: number) => {
    const updated = [...values];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <div>
      {label && <p className="text-sm font-medium text-dark/80 mb-2">{label}</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {values.map((url, i) => (
          <div key={i} className="relative group aspect-square rounded-xl overflow-hidden bg-sand/20 border border-sand/40">
            <Image src={url} alt={`Image ${i + 1}`} fill className="object-cover" unoptimized />
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute top-1.5 right-1.5 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}

        {values.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="aspect-square rounded-xl border-2 border-dashed border-sand/50 hover:border-gold hover:bg-gold/5 flex flex-col items-center justify-center gap-1 transition-colors disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="h-6 w-6 text-gold animate-spin" />
            ) : (
              <>
                <Plus className="h-6 w-6 text-dark/40" />
                <span className="text-xs text-dark/40">Add</span>
              </>
            )}
          </button>
        )}
      </div>

      <p className="text-xs text-dark/40 mt-2">{values.length} / {max} images</p>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => { if (e.target.files) upload(e.target.files); }}
      />
    </div>
  );
}
