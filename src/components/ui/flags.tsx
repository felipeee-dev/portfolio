import type { Locale } from "@/content/site";

// Bandeiras simplificadas (SVG próprio, 3:2), para o seletor de idioma.
export function Flag({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <svg viewBox="0 0 30 20" className={`overflow-hidden rounded-[3px] ring-1 ring-white/15 ${className}`} aria-hidden>
      {locale === "pt" && (
        <>
          <rect width="30" height="20" fill="#009c3b" />
          <path d="M15 2.6 27 10 15 17.4 3 10z" fill="#ffdf00" />
          <circle cx="15" cy="10" r="4.6" fill="#002776" />
          <path d="M10.6 9.1c2.9-.6 6-.2 8.7 1.2" stroke="#fff" strokeWidth="0.9" fill="none" />
        </>
      )}
      {locale === "en" && (
        <>
          <rect width="30" height="20" fill="#fff" />
          {[0, 2, 4, 6, 8, 10, 12].map((i) => (
            <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#b22234" />
          ))}
          <rect width="13" height={(20 / 13) * 7} fill="#3c3b6e" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => <circle key={`${r}-${c}`} cx={2 + c * 3} cy={2 + r * 3.2} r="0.6" fill="#fff" />),
          )}
        </>
      )}
      {locale === "es" && (
        <>
          <rect width="30" height="20" fill="#aa151b" />
          <rect y="5" width="30" height="10" fill="#f1bf00" />
        </>
      )}
      {locale === "fr" && (
        <>
          <rect width="10" height="20" fill="#002395" />
          <rect x="10" width="10" height="20" fill="#fff" />
          <rect x="20" width="10" height="20" fill="#ed2939" />
        </>
      )}
    </svg>
  );
}
