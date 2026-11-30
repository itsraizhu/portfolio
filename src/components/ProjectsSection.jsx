import { ExternalLink, FolderGit2 } from 'lucide-react'
import { projects } from '../data/portfolio'

export default function ProjectsSection() {
  return (
    <section
      id="proyek"
      className="scroll-mt-16 border-t py-14 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
        <div className="space-y-2">
          <h2
            className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
            style={{ color: 'var(--text)' }}
          >
            Proyek
          </h2>
          <p className="text-base" style={{ color: 'var(--text-muted)' }}>
            Kumpulan karya dan eksperimen pribadi yang sedang disiapkan untuk dipublikasikan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`flex flex-col justify-between rounded-lg border p-6 space-y-5 ${
                project.isPlaceholder ? 'border-dashed' : ''
              }`}
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: project.isPlaceholder
                  ? 'var(--border-strong)'
                  : 'var(--border)',
              }}
            >
              <div className="space-y-3">
                <span
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--surface)',
                    color: 'var(--green)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--mustard)' }}
                  />
                  {project.statusLabel}
                </span>

                <h3
                  className="text-xl font-bold tracking-[-0.02em]"
                  style={{ color: 'var(--text)' }}
                >
                  {project.title}
                </h3>

                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {project.description}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
                <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded px-2 py-0.5 text-xs font-medium border"
                      style={{
                        borderColor: 'var(--border)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-4 text-sm font-semibold">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                      style={{ color: 'var(--green)' }}
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Demo</span>
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1.5 opacity-60 cursor-not-allowed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Demo (segera)</span>
                    </span>
                  )}

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                      style={{ color: 'var(--text)' }}
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      <span>Repo</span>
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1.5 opacity-60 cursor-not-allowed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      <span>Repo (segera)</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
