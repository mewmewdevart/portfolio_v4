import { showcaseSections } from '../../data/content'
import { ShowcaseSection } from './ShowcaseSection'

/** Wrapper for showcase sections below the profile band. */
export function ShowcaseGrid() {
  return (
    <>
      {showcaseSections.map((section) => (
        <ShowcaseSection key={section.id} {...section} />
      ))}
    </>
  )
}
