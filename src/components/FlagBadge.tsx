export function FlagBadge({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 border border-charcoal bg-khaki px-2 py-1 text-charcoal ${
        compact ? "text-xs" : "text-sm"
      } font-bold uppercase tracking-[0.14em]`}
    >
      <svg
        viewBox="0 0 38 20"
        className={compact ? "h-3 w-6" : "h-3.5 w-7"}
        aria-hidden="true"
      >
        <rect width="38" height="20" fill="#f5efe4" />
        <rect y="0" width="38" height="1.54" fill="#141413" />
        <rect y="3.08" width="38" height="1.54" fill="#141413" />
        <rect y="6.16" width="38" height="1.54" fill="#141413" />
        <rect y="9.24" width="38" height="1.54" fill="#141413" />
        <rect y="12.32" width="38" height="1.54" fill="#141413" />
        <rect y="15.4" width="38" height="1.54" fill="#141413" />
        <rect y="18.48" width="38" height="1.52" fill="#141413" />
        <rect width="15.2" height="10.8" fill="#141413" />
        <g fill="#f5efe4">
          <circle cx="2.4" cy="2.2" r="0.55" />
          <circle cx="5.2" cy="2.2" r="0.55" />
          <circle cx="8" cy="2.2" r="0.55" />
          <circle cx="10.8" cy="2.2" r="0.55" />
          <circle cx="3.8" cy="4.2" r="0.55" />
          <circle cx="6.6" cy="4.2" r="0.55" />
          <circle cx="9.4" cy="4.2" r="0.55" />
          <circle cx="2.4" cy="6.2" r="0.55" />
          <circle cx="5.2" cy="6.2" r="0.55" />
          <circle cx="8" cy="6.2" r="0.55" />
          <circle cx="10.8" cy="6.2" r="0.55" />
          <circle cx="3.8" cy="8.2" r="0.55" />
          <circle cx="6.6" cy="8.2" r="0.55" />
          <circle cx="9.4" cy="8.2" r="0.55" />
        </g>
      </svg>
      Veteran Owned
    </span>
  );
}
