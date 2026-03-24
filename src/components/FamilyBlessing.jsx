export function FamilyBlessing({ invitation }) {
  const hasCouplePair = invitation.groom && invitation.bride

  return (
    <section
      aria-label="Family blessings"
      className="px-3 py-8 max-[380px]:px-2.5 max-[380px]:py-6 sm:px-6 sm:py-12 lg:px-10"
    >
      <div
        className="blessing-card reveal-up mx-auto max-w-5xl rounded-[1.6rem] border border-white/10 bg-[linear-gradient(135deg,#14346f_0%,#2158b3_52%,#56a7ff_100%)] px-4 py-7 text-center text-white shadow-[0_24px_80px_rgba(7,21,56,0.35)] max-[380px]:rounded-[1.25rem] max-[380px]:px-3 max-[380px]:py-6 sm:rounded-[2.25rem] sm:px-10 sm:py-10"
        style={{ '--reveal-delay': '120ms' }}
      >
        <div className="pointer-events-none absolute left-6 top-6 h-14 w-14 rounded-full border border-white/10 bg-white/5 blur-xl" />
        <div className="pointer-events-none absolute bottom-6 right-8 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(255,212,143,0.26),transparent_70%)] blur-xl" />

        <p className="text-[10px] tracking-[0.26em] text-[var(--gold-soft)] uppercase max-[380px]:tracking-[0.18em] sm:text-xs sm:tracking-[0.34em]">
          {invitation.footerTagline}
        </p>

        <div className="mt-3 flex items-center justify-center gap-3 text-[var(--gold-soft)]">
          <span className="h-px w-10 bg-[linear-gradient(90deg,transparent,rgba(255,212,143,.8))]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--gold-soft)] shadow-[0_0_18px_rgba(255,212,143,0.75)]" />
          <span className="h-px w-10 bg-[linear-gradient(90deg,rgba(255,212,143,.8),transparent)]" />
        </div>

        <h3 className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-[var(--font-display)] text-3xl leading-tight max-[380px]:text-[1.7rem] sm:mt-6 sm:gap-x-5 sm:text-5xl">
          {invitation.groom ? <span className="break-words">{invitation.groom}</span> : null}
          {hasCouplePair ? (
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold-line)] bg-white/10 text-xl leading-none text-white shadow-[0_10px_24px_rgba(255,255,255,0.14)] sm:h-12 sm:w-12 sm:text-2xl">
              {'\u2661'}
            </span>
          ) : null}
          {invitation.bride ? <span className="break-words">{invitation.bride}</span> : null}
        </h3>

        <p className="mx-auto mt-3 max-w-3xl text-base leading-7 text-white/88 max-[380px]:text-[0.95rem] max-[380px]:leading-6 sm:mt-4 sm:text-lg sm:leading-8">
          {invitation.note}
        </p>

        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-[11px] tracking-[0.2em] text-white/85 uppercase shadow-[0_12px_30px_rgba(7,21,56,0.18)] max-[380px]:mt-4 max-[380px]:px-3.5 max-[380px]:py-1.5 max-[380px]:tracking-[0.14em] sm:mt-6 sm:px-5 sm:text-sm sm:tracking-[0.28em]">
          <span className="h-2 w-2 rounded-full bg-[var(--gold-soft)] shadow-[0_0_14px_rgba(255,212,143,0.75)]" />
          {invitation.day}, {invitation.date}
        </p>
      </div>
    </section>
  )
}
