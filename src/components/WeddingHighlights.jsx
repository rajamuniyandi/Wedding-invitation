import { buildResponsiveImage } from '../utils/responsiveImage'

function MapPinIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 21s-6-4.35-6-10a6 6 0 1 1 12 0c0 5.65-6 10-6 10Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2.3" fill="currentColor" />
    </svg>
  )
}

function ArrowUpRightIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DetailCard({ label, value, delay = 0 }) {
  return (
    <article
      className="reveal-up rounded-[1.25rem] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(244,249,255,0.94))] p-4 shadow-[0_18px_40px_rgba(27,55,114,0.08)] max-[380px]:rounded-[1rem] max-[380px]:p-3 sm:rounded-[1.75rem] sm:p-5"
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      <p className="text-[10px] tracking-[0.22em] text-[var(--accent)] uppercase max-[380px]:tracking-[0.18em] sm:text-xs sm:tracking-[0.3em]">
        {label}
      </p>
      <p className="mt-2 break-words font-[var(--font-display)] text-xl leading-tight text-[var(--ink-deep)] max-[380px]:text-[1.15rem] sm:mt-3 sm:text-2xl">
        {value}
      </p>
    </article>
  )
}

function VenueLinkCard({ invitation, delay = 0 }) {
  if (!invitation.venueMapUrl) {
    return <DetailCard label="Venue" value={invitation.venue} delay={delay} />
  }

  return (
    <a
      href={invitation.venueMapUrl}
      target="_blank"
      rel="noreferrer"
      className="reveal-up group relative mt-4 flex flex-col gap-4 overflow-hidden rounded-[1.5rem] border border-[#a7c9ff] bg-[linear-gradient(135deg,rgba(255,255,255,0.98),rgba(232,243,255,0.98)_55%,rgba(214,233,255,0.98))] p-4 shadow-[0_22px_54px_rgba(27,55,114,0.12)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_64px_rgba(27,55,114,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2d6fd0] max-[380px]:mt-3 max-[380px]:rounded-[1.2rem] max-[380px]:p-3 sm:mt-6 sm:rounded-[1.9rem] sm:p-6"
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      <div className="pointer-events-none absolute -right-5 -top-6 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(86,167,255,0.28),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-10 left-12 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(255,212,143,0.26),transparent_72%)]" />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.24em] text-[var(--accent)] uppercase max-[380px]:tracking-[0.18em] sm:text-xs sm:tracking-[0.3em]">
            Venue
          </p>
          <h4 className="mt-2 break-words font-[var(--font-display)] text-xl leading-tight text-[var(--ink-deep)] max-[380px]:text-[1.15rem] sm:text-[1.85rem]">
            {invitation.venue}
          </h4>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--ink-muted)] max-[380px]:text-[0.9rem] max-[380px]:leading-5 sm:text-base">
            {invitation.location}
          </p>
        </div>

        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[1.1rem] border border-white/85 bg-white/78 text-[#2053ac] shadow-[0_12px_28px_rgba(32,83,172,0.16)] transition duration-500 group-hover:-rotate-6 group-hover:scale-110 max-[380px]:h-10 max-[380px]:w-10 max-[380px]:rounded-[0.9rem] sm:h-14 sm:w-14 sm:rounded-[1.25rem]">
          <MapPinIcon className="h-6 w-6 max-[380px]:h-5 max-[380px]:w-5 sm:h-7 sm:w-7" />
        </span>
      </div>

      <div className="relative flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#1c4f9d,#4b90ec)] px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-white uppercase shadow-[0_12px_24px_rgba(28,79,157,0.24)] max-[380px]:px-3 max-[380px]:py-1.5 max-[380px]:tracking-[0.12em] sm:text-xs">
          Open in Google Maps
          <ArrowUpRightIcon className="h-4 w-4" />
        </span>
        <span className="text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-muted)] uppercase max-[380px]:tracking-[0.1em] sm:text-xs">
          Tap to view the location
        </span>
      </div>
    </a>
  )
}

export function WeddingHighlights({ invitation }) {
  const detailCards = [
    { label: 'Date', value: `${invitation.day}, ${invitation.date}` },
    { label: 'Time', value: invitation.time },
    { label: 'Place', value: invitation.location },
  ]

  const coupleCardClasses = [
    'sm:translate-y-8 sm:-rotate-[1.5deg]',
    'sm:-translate-y-4 sm:rotate-[1.35deg]',
  ]

  return (
    <section className="px-3 py-8 max-[380px]:px-2.5 max-[380px]:py-6 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 max-[380px]:gap-3 sm:gap-6 lg:grid-cols-[.95fr_1.05fr]">
          <div
            className="reveal-up relative overflow-hidden rounded-[1.5rem] border border-white/70 bg-[linear-gradient(180deg,#f6fbff_0%,#e8f3ff_100%)] p-4 shadow-[0_24px_60px_rgba(27,55,114,0.08)] max-[380px]:rounded-[1.25rem] max-[380px]:p-3 sm:rounded-[2rem] sm:p-8"
            style={{ '--reveal-delay': '40ms' }}
          >
            <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(86,167,255,.12)_1px,transparent_1px)] [background-size:20px_20px]" />
            <p className="text-[10px] tracking-[0.24em] text-[var(--accent)] uppercase max-[380px]:tracking-[0.18em] sm:text-xs sm:tracking-[0.3em]">
              {invitation.detailsTagline}
            </p>
            <h3 className="mt-3 break-words font-[var(--font-display)] text-3xl leading-tight text-[var(--ink-deep)] max-[380px]:text-[1.7rem] sm:text-4xl">
              {invitation.detailsHeading}
            </h3>
            <div className="mt-4 flex items-center gap-3 text-[var(--gold-rich)]">
              <span className="h-px w-14 bg-[linear-gradient(90deg,var(--gold-line),transparent)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--gold-rich)] shadow-[0_0_18px_rgba(229,178,93,0.45)]" />
              <span className="h-px w-14 bg-[linear-gradient(90deg,transparent,var(--gold-line))]" />
            </div>
            <p className="mt-3 max-w-xl text-base leading-7 text-[var(--ink-muted)] max-[380px]:text-[0.95rem] max-[380px]:leading-6 sm:mt-4 sm:text-lg sm:leading-8">
              {invitation.parents}
            </p>

            <div className="mt-5 grid gap-3 max-[380px]:mt-4 max-[380px]:gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-4">
              {detailCards.map((detail, index) => (
                <DetailCard
                  key={detail.label}
                  label={detail.label}
                  value={detail.value}
                  delay={120 + index * 80}
                />
              ))}
            </div>

            <VenueLinkCard invitation={invitation} delay={340} />
          </div>

          <div className="grid gap-3 min-[480px]:grid-cols-2 sm:gap-4">
            {invitation.coupleImages?.map((image, index) => {
              const responsiveImage = buildResponsiveImage(image.src)

              return (
                <article
                  key={image.src}
                  className={`group relative overflow-visible ${coupleCardClasses[index % coupleCardClasses.length]}`}
                >
                  <div className="absolute inset-x-8 top-3 h-20 rounded-full bg-[radial-gradient(circle,rgba(86,167,255,0.22),transparent_72%)] blur-2xl" />
                  <div
                    className="reveal-up overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white p-2.5 shadow-[0_22px_48px_rgba(27,55,114,0.12)] transition duration-500 group-hover:-translate-y-1 max-[380px]:rounded-[1.25rem] max-[380px]:p-2 sm:rounded-[2rem] sm:p-3"
                    style={{ '--reveal-delay': `${220 + index * 120}ms` }}
                  >
                    <img
                      src={responsiveImage.src}
                      srcSet={responsiveImage.srcSet}
                      sizes="(max-width: 479px) 100vw, (max-width: 1023px) 50vw, 420px"
                      alt={image.alt}
                      className="aspect-[4/5] w-full rounded-[1.2rem] object-cover object-top transition duration-700 group-hover:scale-[1.04] max-[380px]:rounded-[1rem] sm:h-80 sm:aspect-auto sm:rounded-[1.5rem] sm:object-center"
                      loading="lazy"
                      decoding="async"
                    />
                    <p className="px-2 pb-1 pt-3 text-center text-[11px] tracking-[0.18em] text-[var(--gold-rich)] uppercase max-[380px]:px-1 max-[380px]:pt-2.5 max-[380px]:tracking-[0.14em] sm:pb-2 sm:pt-4 sm:text-sm sm:tracking-[0.25em]">
                      {image.label}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
