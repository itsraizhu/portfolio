import { profile } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="border-t py-8"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6"
        style={{ color: 'var(--text-muted)' }}
      >
        <p className="font-medium" style={{ color: 'var(--text)' }}>
          {profile.fullName}
        </p>
        <p>Sistem Informasi · Universitas Mulawarman · {year}</p>
      </div>
    </footer>
  )
}
