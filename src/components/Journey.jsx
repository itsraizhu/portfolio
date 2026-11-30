import { journey } from '../data/portfolio'

export default function Journey() {
  return (
    <section
      id="perjalanan"
      className="scroll-mt-16 border-t py-14 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10">
        <h2
          className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
          style={{ color: 'var(--text)' }}
        >
          Perjalanan
        </h2>

        <ol
          className="relative space-y-8 border-l-2 pl-6 sm:pl-8"
          style={{ borderColor: 'var(--green)' }}
        >
          {journey.map((item, idx) => {
            const isLast = idx === journey.length - 1
            return (
              <li key={item.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] sm:-left-[41px] top-1.5 h-3.5 w-3.5 rounded-full border-2"
                  style={{
                    backgroundColor: isLast ? 'var(--mustard)' : 'var(--bg)',
                    borderColor: isLast ? 'var(--green)' : 'var(--green)',
                  }}
                />
                <div className="space-y-1.5">
                  <span
                    className="inline-block text-sm font-semibold"
                    style={{ color: 'var(--green)' }}
                  >
                    {item.period}
                  </span>
                  <h3
                    className="text-xl font-bold tracking-[-0.02em]"
                    style={{ color: 'var(--text)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="max-w-2xl text-base leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
