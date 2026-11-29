import Image from "next/image";

export default function BlogBody({ content }: { content: string }) {
  const parts = content.split(/(!\[[^\]]*\]\([^)]+\))/g);

  return (
    <div className="space-y-5">
      {parts.map((part, i) => {
        const img = part.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
        if (img) {
          return (
            <div key={i} className="relative aspect-[16/9] rounded-xl overflow-hidden bg-sand/20">
              <Image src={img[2]} alt={img[1] || "Blog photo"} fill className="object-cover" sizes="100vw" />
            </div>
          );
        }
        const text = part.trim();
        if (!text) return null;
        return (
          <p key={i} className="text-dark/80 leading-relaxed whitespace-pre-wrap">
            {text}
          </p>
        );
      })}
    </div>
  );
}
