/** The Google "G", as fills and paths on a 24 by 24 grid. */
export const GOOGLE_G = [
  {
    fill: "#4285F4",
    d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
  },
  {
    fill: "#34A853",
    d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
  },
  {
    fill: "#FBBC05",
    d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
  },
  {
    fill: "#EA4335",
    d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
  },
];

// Social icons for the footer.
const SOCIALS = [
  {
    name: "Facebook",
    bg: "#1877F2",
    href: "https://www.facebook.com/people/Ruff-Removal-Co/61574256099851/",
    paths: [
      {
        fill: "#fff",
        d: "M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8Z",
      },
    ],
  },
  {
    name: "Instagram",
    bg: "linear-gradient(45deg,#feda75,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5)",
    href: "https://www.instagram.com/ruffremovalco",
    paths: [
      {
        fill: "#fff",
        d: "M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM20.9 8c-.1-1.4-.4-2.7-1.4-3.6-1-1-2.2-1.3-3.6-1.4-1.4-.1-5.7-.1-7.2 0-1.4.1-2.6.4-3.6 1.4S3.8 6.6 3.7 8c-.1 1.4-.1 5.7 0 7.2.1 1.4.4 2.6 1.4 3.6s2.2 1.3 3.6 1.4c1.4.1 5.7.1 7.2 0 1.4-.1 2.7-.4 3.6-1.4 1-1 1.3-2.2 1.4-3.6.1-1.4.1-5.8 0-7.2Zm-1.9 8.8a2.9 2.9 0 0 1-1.6 1.6c-1.1.4-3.8.3-5 .3s-3.9.1-5-.3a2.9 2.9 0 0 1-1.6-1.6c-.4-1.1-.3-3.8-.3-5s-.1-3.9.3-5a2.9 2.9 0 0 1 1.6-1.6c1.1-.4 3.8-.3 5-.3s3.9-.1 5 .3a2.9 2.9 0 0 1 1.6 1.6c.4 1.1.3 3.8.3 5s.1 3.9-.3 5Z",
      },
    ],
  },
  {
    name: "TikTok",
    bg: "#000",
    href: "https://www.tiktok.com/@ruffremovalco",
    paths: [
      {
        fill: "#fff",
        d: "M16.6 3h-3.3v12.4a2.8 2.8 0 1 1-2-2.7V9.3a6.1 6.1 0 1 0 5.3 6.1V9.1a7.6 7.6 0 0 0 4.4 1.4V7.2a4.4 4.4 0 0 1-4.4-4.2Z",
      },
    ],
  },
  {
    name: "Google reviews",
    bg: "#fff",
    href: "https://g.page/r/CTevxve_mOUFEAI/review",
    paths: GOOGLE_G,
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
            className="flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-sand/80 transition hover:scale-110 hover:ring-sand"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              {s.paths.map((path) => (
                <path key={path.fill + path.d.slice(0, 12)} d={path.d} fill={path.fill} />
              ))}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
