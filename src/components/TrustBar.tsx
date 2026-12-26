const ITEMS = [
  "2026 Angi Super Service Award",
  "Veteran Owned & Family Operated",
  "Licensed & Insured · WA Lic. #606171254",
  "Free Estimates",
  "10% Off Military & First Responders",
];

export function TrustBar() {
  return (
    <div className="bg-white px-4">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-charcoal/15 py-5 text-sm font-bold text-charcoal">
        {ITEMS.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <span className="text-rust" aria-hidden="true">✦</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
