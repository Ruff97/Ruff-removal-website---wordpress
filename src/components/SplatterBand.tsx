export function SplatterBand({ className = "" }: { className?: string }) {
  return (
    <div
      className={`splatter-band h-4 w-full border-y-2 border-charcoal ${className}`}
      aria-hidden="true"
    />
  );
}
