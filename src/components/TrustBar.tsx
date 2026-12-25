const ITEMS = [
  "2026 Angi Super Service Award",
  "Veteran Owned & Family Operated",
  "Licensed & Insured · WA Lic. #606171254",
  "Open 24/7",
  "Free Estimates",
  "10% Off Military & First Responders",
  "No Job Too Small",
  "We Leave It Cleaner",
];

export function TrustBar() {
  return (
    <div className="border-y-2 border-charcoal bg-sand">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-3 text-xs font-bold uppercase tracking-wide text-charcoal">
        {ITEMS.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 bg-rust" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
