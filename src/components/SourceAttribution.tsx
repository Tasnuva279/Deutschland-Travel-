import { ExternalLink, Info } from "lucide-react";
import type { ImageAttribution } from "@/types";

interface Props {
  attribution: ImageAttribution;
  variant?: "inline" | "badge";
  className?: string;
}

/** Shows freely-licensed image credit (Wikimedia Commons-style). */
export default function SourceAttribution({ attribution, variant = "inline", className }: Props) {
  if (variant === "badge") {
    return (
      <a
        href={attribution.sourceLink}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center gap-1 rounded-full bg-mahogany-deep/55 px-2.5 py-1 text-[10px] font-medium text-cream/90 backdrop-blur transition-colors hover:bg-mahogany-deep/75 ${className ?? ""}`}
        title={`${attribution.author} · ${attribution.license} · ${attribution.sourceName}`}
      >
        <Info size={11} />
        {attribution.sourceName} · {attribution.license}
      </a>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-charcoal-muted ${className ?? ""}`}>
      <span>Image reference:</span>
      <span className="font-medium text-charcoal-soft">{attribution.author}</span>
      <span>·</span>
      <span>{attribution.license}</span>
      <span>·</span>
      <a
        href={attribution.sourceLink}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-0.5 font-medium text-terracotta hover:underline"
      >
        {attribution.sourceName}
        <ExternalLink size={11} />
      </a>
    </div>
  );
}
