import { focuses } from '../data/portfolio'

export default function FocusGrid() {
  return (
    <section
      id="fokus"
      className="scroll-mt-16 border-t py-14 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
        <h2
          className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
          style={{ color: 'var(--text)' }}
        >
          Fokus belajar
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {focuses.map((item) => (
            <article
              key={item.number}
              className="rounded-lg border p-6 space-y-2.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3
                  className="text-xl font-bold tracking-[-0.02em]"
                  style={{ color: 'var(--text)' }}
                >
                  {item.title}
                </h3>
                <span
                  className="text-sm font-bold tabular-nums"
                  style={{ color: 'var(--mustard)' }}
                >
                  {item.number}
                </span>
              </div>
              <p
                className="text-base leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
