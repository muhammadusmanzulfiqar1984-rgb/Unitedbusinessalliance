"use client";
import Link from "next/link";
import { useRef } from "react";

export type TreeNode = { label: string; href?: string; holder?: string; note?: string; children?: TreeNode[] };

function Node({ node, depth }: { node: TreeNode; depth: number }) {
  const head = (
    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className={depth === 0 ? "font-serif text-2xl text-[#123b2d]" : depth === 1 ? "font-serif text-xl text-[#123b2d]" : "text-sm font-semibold text-[#2c4237]"}>{node.label}</span>
      {node.holder && <span className="text-xs font-semibold text-[#8d733d]">{node.holder}</span>}
      {node.note && <span className="text-[10px] uppercase tracking-[.16em] text-[#a8916a]">{node.note}</span>}
      {node.href && <Link href={node.href} onClick={(e) => e.stopPropagation()} className="text-[10px] font-bold uppercase tracking-[.14em] text-[#9a7d42] hover:underline">Open →</Link>}
    </span>
  );
  if (!node.children?.length) return <div className="py-2 pl-6">{head}</div>;
  return (
    <details open={depth < 2} className="group/node">
      <summary className="flex cursor-pointer list-none items-start gap-3 py-2 marker:hidden [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center border border-[#c9b27a] text-[10px] leading-none text-[#9a7d42] group-open/node:bg-[#123b2d] group-open/node:text-white">
          <span className="group-open/node:hidden">+</span><span className="hidden group-open/node:inline">−</span>
        </span>
        {head}
      </summary>
      <div className="ml-2 border-l border-[#d8c89e] pl-5">{node.children.map((c, i) => <Node key={`${i}-${c.label}`} node={c} depth={depth + 1} />)}</div>
    </details>
  );
}

export function OrgTree({ root }: { root: TreeNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const setAll = (open: boolean) => ref.current?.querySelectorAll("details").forEach((d) => (d.open = open));
  return (
    <div>
      <div className="flex gap-2">
        <button type="button" onClick={() => setAll(true)} className="border border-[#d8c89e] px-4 py-2 text-[11px] font-semibold uppercase tracking-[.14em] text-[#8d733d] hover:bg-[#f2efe6]">Expand all</button>
        <button type="button" onClick={() => setAll(false)} className="border border-[#d8c89e] px-4 py-2 text-[11px] font-semibold uppercase tracking-[.14em] text-[#8d733d] hover:bg-[#f2efe6]">Collapse all</button>
      </div>
      <div ref={ref} className="mt-6 overflow-x-auto border border-[#e5dfd2] bg-white p-6 md:p-10"><Node node={root} depth={0} /></div>
    </div>
  );
}
