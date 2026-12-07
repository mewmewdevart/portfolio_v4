import { useEffect } from 'react'
import { showcaseSections } from '../../data/content'
import { ScrollTrigger } from '../../lib/gsap'
import { ShowcaseSection } from './ShowcaseSection'

/** Lazy-loaded wrapper for below-the-fold showcase sections. */
export function ShowcaseGrid() {
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [])

  return (
    <>
      {showcaseSections.map((section) => (
        <ShowcaseSection key={section.id} {...section} />
      ))}
    </>
  )
}
