import { useI18n } from '../../i18n'
import { ShowcaseSection } from './ShowcaseSection'

/** Wrapper for showcase sections below the profile band. */
export function ShowcaseGrid() {
  const { showcaseSections } = useI18n()

  return (
    <>
      {showcaseSections.map((section) => (
        <ShowcaseSection key={section.id} {...section} />
      ))}
    </>
  )
}
