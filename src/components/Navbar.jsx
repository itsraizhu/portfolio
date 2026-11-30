import { navLinks, profile } from '../data/portfolio'

export default function Navbar() {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 88%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3.5 py-3.5 sm:px-6"
      >
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 sm:gap-2 font-bold tracking-tight text-sm sm:text-lg whitespace-nowrap shrink-0"
          style={{ color: 'var(--text)' }}
        >
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full shrink-0"
            style={{ backgroundColor: 'var(--red)' }}
          />
          <span className="sm:hidden">Fairuz</span>
          <span className="hidden sm:inline">{profile.shortName}</span>
        </a>

        <ul className="flex items-center gap-2.5 sm:gap-7 text-[13px] sm:text-base font-medium">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="transition-colors hover:underline underline-offset-4 decoration-2"
                style={{
                  color: 'var(--text-muted)',
                  textDecorationColor: 'var(--mustard)',
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
