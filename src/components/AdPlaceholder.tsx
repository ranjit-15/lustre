interface AdPlaceholderProps {
  placement: string;
  size?: "leaderboard" | "rectangle";
  className?: string;
}

export function AdPlaceholder({
  placement,
  size = "leaderboard",
  className = "",
}: AdPlaceholderProps) {
  const dimensions =
    size === "rectangle"
      ? "min-h-[250px] max-w-[336px]"
      : "min-h-[90px] max-w-[970px]";

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      className={`mx-auto flex w-full ${dimensions} items-center justify-center rounded-2xl border border-dashed border-[#d6c9c4] bg-[#f7f1ee] px-4 py-6 text-center dark:border-slate-700 dark:bg-slate-900 ${className}`}
    >
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#927f77] dark:text-slate-400">
          Advertisement
        </p>
        <p className="mt-2 text-sm text-[#927f77] dark:text-slate-400">
          Native banner placement reserved
        </p>
      </div>
    </aside>
  );
}
