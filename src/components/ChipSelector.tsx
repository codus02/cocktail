"use client";

interface ChipItem {
  id: string;
  label: string;
  emoji?: string;
  desc?: string;
}

interface ChipSelectorProps {
  items: readonly ChipItem[];
  selected: string[];
  onToggle: (id: string) => void;
  single?: boolean; // 단일 선택 모드
  size?: "sm" | "md" | "lg";
}

export default function ChipSelector({
  items,
  selected,
  onToggle,
  single = false,
  size = "md",
}: ChipSelectorProps) {
  const sizeClass = {
    sm: "px-3 py-1.5 text-sm gap-1.5",
    md: "px-4 py-2.5 text-sm gap-2",
    lg: "px-5 py-3.5 text-base gap-2.5",
  }[size];

  return (
    <div className="flex flex-wrap gap-2.5">
      {items.map((item) => {
        const active = selected.includes(item.id);
        return (
          <button
            key={item.id}
            onClick={() => onToggle(item.id)}
            className={[
              "relative flex items-center rounded-xl font-medium transition-all duration-200",
              "border select-none cursor-pointer",
              sizeClass,
              active
                ? "bg-gold/10 border-gold text-gold shadow-[0_0_16px_rgba(201,168,76,0.2)]"
                : "bg-bg-elevated/60 border-ink-faint/40 text-ink-muted hover:border-ink-muted hover:text-ink hover:bg-bg-elevated",
            ].join(" ")}
          >
            {item.emoji && (
              <span className="text-base leading-none">{item.emoji}</span>
            )}
            <span>{item.label}</span>
            {item.desc && (
              <span
                className={`text-xs ${active ? "text-gold/70" : "text-ink-faint"}`}
              >
                {item.desc}
              </span>
            )}
            {active && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full flex items-center justify-center text-bg text-[10px] font-bold">
                ✓
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
