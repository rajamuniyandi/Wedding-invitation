import { useEffect, useLayoutEffect } from 'react'
import invitationDataSource from './data/invitationData'
import { FamilyBlessing } from './components/FamilyBlessing'
import { InvitationHero } from './components/InvitationHero'
import { PhotoGallery } from './components/PhotoGallery'
import { WeddingHighlights } from './components/WeddingHighlights'

function normalizeInvitationData(source) {
  return {
    ...source,
    coupleImages: Array.isArray(source?.coupleImages) ? source.coupleImages : [],
    galleryImages: Array.isArray(source?.galleryImages) ? source.galleryImages : [],
  }
}

function App() {
  const invitation = normalizeInvitationData(invitationDataSource)

  useEffect(() => {
    if (!import.meta.hot) {
      return undefined
    }

    import.meta.hot.accept('./data/invitationData.js', () => {
      window.location.reload()
    })

    return undefined
  }, [])

  useLayoutEffect(() => {
    const root = document.documentElement
    const revealElements = Array.from(document.querySelectorAll('.reveal-up'))

    root.classList.add('motion-ready')

    if (!revealElements.length) {
      return () => {
        root.classList.remove('motion-ready')
      }
    }

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => {
        element.classList.add('is-visible')
      })

      return () => {
        root.classList.remove('motion-ready')
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -8% 0px',
      },
    )

    revealElements.forEach((element) => {
      observer.observe(element)
    })

    return () => {
      observer.disconnect()
      root.classList.remove('motion-ready')
    }
  }, [])

  return (
    <main className="min-h-screen bg-[var(--page-bg)] text-[var(--ink)]">
      <InvitationHero invitation={invitation} />
      <WeddingHighlights invitation={invitation} />
      <PhotoGallery invitation={invitation} />
      <FamilyBlessing invitation={invitation} />
    </main>
  )
}

export default App
