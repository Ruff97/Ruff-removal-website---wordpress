// Social icons for the footer.
const SOCIALS = [
  {
    name: "Facebook",
    bg: "#1877F2",
    colors: ["#fff"],
    href: "https://www.facebook.com/people/Ruff-Removal-Co/61574256099851/",
    path: "M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8Z",
  },
  {
    name: "Instagram",
    bg: "linear-gradient(45deg,#feda75,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5)",
    colors: ["#fff"],
    href: "https://www.instagram.com/ruffremovalco",
    path: "M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM20.9 8c-.1-1.4-.4-2.7-1.4-3.6-1-1-2.2-1.3-3.6-1.4-1.4-.1-5.7-.1-7.2 0-1.4.1-2.6.4-3.6 1.4S3.8 6.6 3.7 8c-.1 1.4-.1 5.7 0 7.2.1 1.4.4 2.6 1.4 3.6s2.2 1.3 3.6 1.4c1.4.1 5.7.1 7.2 0 1.4-.1 2.7-.4 3.6-1.4 1-1 1.3-2.2 1.4-3.6.1-1.4.1-5.8 0-7.2Zm-1.9 8.8a2.9 2.9 0 0 1-1.6 1.6c-1.1.4-3.8.3-5 .3s-3.9.1-5-.3a2.9 2.9 0 0 1-1.6-1.6c-.4-1.1-.3-3.8-.3-5s-.1-3.9.3-5a2.9 2.9 0 0 1 1.6-1.6c1.1-.4 3.8-.3 5-.3s3.9-.1 5 .3a2.9 2.9 0 0 1 1.6 1.6c.4 1.1.3 3.8.3 5s.1 3.9-.3 5Z",
  },
  {
    name: "TikTok",
    bg: "#000",
    colors: ["#fff"],
    href: "https://www.tiktok.com/@ruffremovalco",
    path: "M16.6 3h-3.3v12.4a2.8 2.8 0 1 1-2-2.7V9.3a6.1 6.1 0 1 0 5.3 6.1V9.1a7.6 7.6 0 0 0 4.4 1.4V7.2a4.4 4.4 0 0 1-4.4-4.2Z",
  },
  {
    name: "Google reviews",
    bg: "#fff",
    colors: ["#4285F4", "#34A853", "#FBBC05", "#EA4335"],
    href: "https://g.page/r/CTevxve_mOUFEAI/review",
    path: "M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Zm-5.6-8a6 6 0 0 1 0-3.9V7.5H3.1a10 10 0 0 0 0 9.1L6.4 14ZM12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.8 9.4 6 12 6Z",
  },
];

export function SocialLinks() {
  return (
    <ul className="mt-4 flex gap-3">
      {SOCIALS.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ruff Removal Co. on ${s.name}`}
            style={{ background: s.bg }}
            className="flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-transparent transition hover:scale-110 hover:ring-sand"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              {s.path.split(/(?=M)/).map((d, i) => (
                <path key={i} d={d} fill={s.colors[i % s.colors.length]} />
              ))}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
