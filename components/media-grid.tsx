import Image from "next/image";
import type { MediaItem } from "@/lib/media";

export function MediaGrid({ items, columns = 3, square = false }: { items: MediaItem[]; columns?: 2 | 3 | 4 | 5; square?: boolean }) {
  // Flex-wrap with fixed widths so an incomplete last row sits centred (symmetrical) rather than left-aligned.
  const w = {
    5: "sm:w-[calc((100%-40px)/3)] lg:w-[calc((100%-80px)/5)]",
    4: "sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]",
    3: "sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]",
    2: "sm:w-[calc((100%-20px)/2)]",
  }[columns];
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {items.map((item) => (
        <figure key={item.src} className={`group w-full border border-[#e5dfd2] bg-white ${w}`}>
          <a href={item.src} target="_blank" rel="noopener noreferrer" className={`relative block overflow-hidden bg-[#123b2d] ${square ? "aspect-square" : "aspect-[4/5]"}`}>
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes={columns >= 4 ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </a>
          <figcaption className="p-5 text-xs leading-6 text-[#66736c]">{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
