import { useEffect, useLayoutEffect } from 'react'
import invitationDataSource from './data/invitationData'
import { FamilyBlessing } from './components/FamilyBlessing'
import { InvitationHero } from './components/InvitationHero'
import { PhotoGallery } from './components/PhotoGallery'
import { SiteFooter } from './components/SiteFooter'
import { WeddingHighlights } from './components/WeddingHighlights'
import { getResponsiveBaseName } from './utils/responsiveImage'

function getImageKey(path) {
  if (typeof path !== 'string' || !path) {
    return ''
  }

  return getResponsiveBaseName(path) ?? path
}

function collectUniqueImagePaths(paths, blockedPaths = []) {
  const seen = new Set(blockedPaths.map(getImageKey).filter(Boolean))
  const uniquePaths = []

  paths.forEach((path) => {
    const imageKey = getImageKey(path)

    if (!imageKey || seen.has(imageKey)) {
      return
    }

    seen.add(imageKey)
    uniquePaths.push(path)
  })

  return uniquePaths
}

function collectUniqueImageObjects(images, blockedPaths = []) {
  const seen = new Set(blockedPaths.map(getImageKey).filter(Boolean))
  const uniqueImages = []

  images.forEach((image) => {
    const src = image?.src
    const imageKey = getImageKey(src)

    if (!imageKey || seen.has(imageKey)) {
      return
    }

    seen.add(imageKey)
    uniqueImages.push(image)
  })

  return uniqueImages
}

function normalizeInvitationData(source) {
  const imageFrame = typeof source?.imageFrame === 'string' ? source.imageFrame : ''
  const coupleImages = collectUniqueImageObjects(
    Array.isArray(source?.coupleImages) ? source.coupleImages : [],
    imageFrame ? [imageFrame] : [],
  )
  const galleryImages = collectUniqueImagePaths(
    Array.isArray(source?.galleryImages) ? source.galleryImages : [],
    [imageFrame, ...coupleImages.map((image) => image.src)],
  )

  return {
    ...source,
    imageFrame,
    coupleImages,
    galleryImages,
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
      <SiteFooter />
    </main>
  )
}

export default App
