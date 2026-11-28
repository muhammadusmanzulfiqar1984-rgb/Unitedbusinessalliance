import Image from "next/image";
import type { MediaItem } from "@/lib/media";

export function MediaGrid({ items, columns = 3, square = false }: { items: MediaItem[]; columns?: 2 | 3 | 4; square?: boolean }) {
  const cols = columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid gap-5 ${cols}`}>
      {items.map((item) => (
        <figure key={item.src} className="group border border-[#e5dfd2] bg-white">
          <a href={item.src} target="_blank" rel="noopener noreferrer" className={`relative block overflow-hidden bg-[#123b2d] ${square ? "aspect-square" : "aspect-[4/5]"}`}>
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes={columns === 4 ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </a>
          <figcaption className="p-5 text-xs leading-6 text-[#66736c]">{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
