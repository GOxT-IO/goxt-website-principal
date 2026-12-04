import { cn } from "@/lib/utils";

// Regla de marca (Rodrigo, 4-dic-2026): "GOXT Venture Lab" siempre va precedido del isotipo.
// El isotipo toma el color del texto (máscara sobre currentColor).
export function Brand({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[0.3em] whitespace-nowrap align-bottom", className)}>
      <span
        aria-hidden
        className="inline-block h-[1.05em] w-[1.1em] shrink-0 bg-current [mask:url(/assets/brand/goxt-isotipo-negro.svg)_center/contain_no-repeat]"
      />
      GOXT Venture Lab
    </span>
  );
}
