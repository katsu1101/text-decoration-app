"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

type Mode = {
  value: "ja" | "eisu" | "mori";
  href: string;
  label: string;
  sub?: string;
  icon?: string;
};

const MODES: Mode[] = [
  { value: "ja", href: "/",        label: "枠デコ",   sub: "日本語", icon: "🖼️" },
  { value: "eisu", href: "/eisu/",  label: "英字デコ", sub: "ABC",  icon: "🔤" },
  { value: "mori", href: "/mori/", label: "もり文字", sub: "結合", icon: "✨" },
];

const modeFromPath = (pathname: string): Mode["value"] => {
  if (pathname.startsWith("/eisu")) return "eisu";
  if (pathname.startsWith("/mori")) return "mori";
  return "ja";
};

export default function ModeNav() {
  const pathname = usePathname();
  const value = modeFromPath(pathname);

  return (
    <div className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur">
      <div className="mx-auto w-full max-w-6xl px-3 py-2">
        <nav aria-label="モード切替" className="flex items-center justify-center">
          <div
            className={cn(
              "inline-flex h-9 items-center justify-center text-muted-foreground",
              "w-full justify-start gap-2",
              "rounded-full bg-slate-100/80 p-1",
              "overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none]",
              "[&::-webkit-scrollbar]:hidden"
            )}
          >
            {MODES.map((m) => {
              const isActive = m.value === value;
              return (
                <Link
                  key={m.value}
                  href={m.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium",
                    "shrink-0 rounded-full px-4 py-2",
                    "transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-slate-900 text-white shadow"
                      : "bg-white/0 text-slate-700 hover:bg-white/60"
                  )}
                >
                  <span className="flex items-center gap-2">
                    {m.icon ? <span aria-hidden>{m.icon}</span> : null}
                    <span className="font-medium">{m.label}</span>
                    {m.sub ? (
                      <span className="text-xs opacity-70 hidden sm:inline">
                        {m.sub}
                      </span>
                    ) : null}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
