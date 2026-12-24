const ITEMS = [
  "Veteran-owned",
  "Family-run",
  "Licensed & insured",
  "Open 24/7",
  "Snohomish & King counties",
];

export function TrustBar() {
  return (
    <div className="border-y border-pine/10 bg-white">
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-pine sm:text-sm">
        {ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
