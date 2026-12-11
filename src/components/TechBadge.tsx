import { ICONS } from "@/data/portfolio";

export default function TechBadge({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  const icon = ICONS[name];
  const box = size === "sm" ? "h-4 w-4" : "h-6 w-6";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-white ${
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-2 text-sm"
      } font-medium text-ink`}
    >
      {icon ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={icon} alt="" className={`${box} object-contain`} loading="lazy" />
      ) : (
        <span className={`${box} grid place-items-center rounded-full bg-accent-soft text-[10px] font-bold text-accent`}>
          {name[0]}
        </span>
      )}
      {name}
    </span>
  );
}
