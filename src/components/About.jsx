import { about } from '../data/portfolio'

export default function About() {
  return (
    <section
      id="tentang"
      className="scroll-mt-16 border-t py-14 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
        <h2
          className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
          style={{ color: 'var(--text)' }}
        >
          {about.title}
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
          {about.columns.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-base sm:text-[17px] leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
