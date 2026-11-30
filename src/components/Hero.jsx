import { profile } from '../data/portfolio'
import TerminalWindow from './TerminalWindow'

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-5xl px-4 pt-8 pb-14 sm:px-6 sm:pt-14 sm:pb-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Foto di kanan pada desktop, tampil lebih dulu pada mobile */}
        <div className="order-first lg:order-last lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-56 sm:w-64 md:w-72 lg:w-full max-w-[300px] mr-3 mb-3">
            {/* Blok kuning mustard bergeser di belakang foto */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg"
              style={{ backgroundColor: 'var(--mustard)' }}
            />
            {/* Bingkai border hijau tua */}
            <div
              className="relative overflow-hidden rounded-lg border-4"
              style={{
                borderColor: 'var(--green)',
                backgroundColor: 'var(--surface)',
              }}
            >
              <img
                src={profile.photo.src}
                alt={profile.photo.alt}
                className="block w-full aspect-[3/4] object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Teks utama & Terminal Linux */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            <h1
              className="text-4xl font-extrabold tracking-[-0.035em] leading-[1.05] sm:text-5xl lg:text-[3.5rem]"
              style={{ color: 'var(--text)' }}
            >
              {profile.fullName}
            </h1>

            <p
              className="border-l-4 pl-4 text-base sm:text-lg leading-relaxed max-w-2xl"
              style={{
                borderColor: 'var(--red)',
                color: 'var(--text-muted)',
              }}
            >
              {profile.role}
            </p>
          </div>

          <TerminalWindow />
        </div>
      </div>
    </section>
  )
}
