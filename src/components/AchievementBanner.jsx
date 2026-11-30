import { achievement } from '../data/portfolio'

export default function AchievementBanner() {
  return (
    <section aria-label="Prestasi" className="mx-auto max-w-5xl px-4 pb-14 sm:px-6 sm:pb-20">
      <div
        className="flex flex-col gap-4 rounded-xl border p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-9"
        style={{
          backgroundColor: 'var(--green)',
          borderColor: 'var(--green)',
          color: 'var(--green-ink)',
        }}
      >
        <div
          className="text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl leading-none shrink-0"
          style={{ color: 'var(--mustard)' }}
        >
          {achievement.rank}
        </div>
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold tracking-[-0.02em] sm:text-2xl">
            {achievement.title}
          </h2>
          <p className="text-sm sm:text-base opacity-90">
            {achievement.subtitle}
          </p>
        </div>
      </div>
    </section>
  )
}
