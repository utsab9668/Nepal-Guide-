"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function BlogDeleteButton({ id }: { id: string }) {
  const router = useRouter();

  const remove = async () => {
    if (!confirm("Delete this post?")) return;
    const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Could not delete post.");
      return;
    }
    toast.success("Post deleted.");
    router.refresh();
  };

  return (
    <button type="button" onClick={remove} className="text-red-600 hover:underline">
      Delete
    </button>
  );
}
