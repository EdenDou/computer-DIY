import { cn } from "@/lib/cn";

export function Metric({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "good" | "warn" }) {
  return (
    <div className="rounded-md border border-zinc-800/80 bg-zinc-900/40 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-[0_0_22px_rgba(59,130,246,0.12),0_18px_60px_rgba(0,0,0,0.42)]">
      <p className="text-xs text-zinc-500">{label}</p>
      <p
        className={cn(
          "mt-1 text-lg font-black",
          tone === "good" && "text-blue-300",
          tone === "warn" && "text-danger",
          tone === "default" && "text-zinc-100"
        )}
      >
        {value}
      </p>
    </div>
  );
}
