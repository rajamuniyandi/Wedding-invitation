import { buildResponsiveImage } from '../utils/responsiveImage'

export function PhotoGallery({ invitation }) {
  const galleryCardClasses = [
    'sm:translate-y-6 sm:-rotate-[1.4deg]',
    'sm:-translate-y-3 sm:rotate-[1deg]',
    'sm:translate-y-10 sm:-rotate-[0.8deg]',
    'sm:-translate-y-2 sm:rotate-[1.3deg]',
    'sm:translate-y-7 sm:-rotate-[1.1deg]',
    'sm:translate-y-1 sm:rotate-[1.45deg]',
  ]

  return (
    <section className="px-3 py-4 max-[380px]:px-2.5 max-[380px]:py-3 sm:px-6 sm:py-6 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-6xl">
        <div
          className="reveal-up mb-4 text-center max-[380px]:mb-3 sm:mb-6"
          style={{ '--reveal-delay': '60ms' }}
        >
          <p className="text-[10px] tracking-[0.24em] text-[var(--accent)] uppercase max-[380px]:tracking-[0.18em] sm:text-xs sm:tracking-[0.32em]">
            {invitation.galleryTagline}
          </p>
          <h3 className="mt-2 break-words font-[var(--font-display)] text-3xl text-[var(--ink-deep)] max-[380px]:text-[1.7rem] sm:mt-3 sm:text-4xl">
            {invitation.galleryHeading}
          </h3>
          <div className="mx-auto mt-3 flex w-fit items-center gap-3 text-[var(--gold-rich)]">
            <span className="h-px w-12 bg-[linear-gradient(90deg,transparent,var(--gold-line))]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--gold-rich)] shadow-[0_0_18px_rgba(229,178,93,0.45)]" />
            <span className="h-px w-12 bg-[linear-gradient(90deg,var(--gold-line),transparent)]" />
          </div>
        </div>

        <div className="grid gap-3 min-[480px]:grid-cols-2 sm:gap-4 xl:grid-cols-3">
          {invitation.galleryImages?.map((src, index) => {
            const responsiveImage = buildResponsiveImage(src)

            return (
              <div
                key={src}
                className={`group relative overflow-visible ${galleryCardClasses[index % galleryCardClasses.length]}`}
              >
                <div className="absolute inset-x-8 top-2 h-20 rounded-full bg-[radial-gradient(circle,rgba(86,167,255,0.24),transparent_72%)] blur-2xl" />
                <div
                  className="reveal-up overflow-hidden rounded-[1.4rem] border border-[var(--line)] bg-white p-2.5 shadow-[0_24px_56px_rgba(27,55,114,0.13)] transition duration-500 group-hover:-translate-y-1 max-[380px]:rounded-[1.15rem] max-[380px]:p-2 sm:rounded-[1.75rem] sm:p-3"
                  style={{ '--reveal-delay': `${120 + index * 90}ms` }}
                >
                  <img
                    src={responsiveImage.src}
                    srcSet={responsiveImage.srcSet}
                    sizes="(max-width: 479px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    alt={`Wedding gallery ${index + 1}`}
                    className="aspect-[4/5] w-full rounded-[1.1rem] object-cover object-top transition duration-700 group-hover:scale-[1.04] max-[380px]:rounded-[0.95rem] sm:h-72 sm:aspect-auto sm:rounded-[1.35rem] sm:object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
