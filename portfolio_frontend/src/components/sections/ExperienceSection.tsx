import { faBriefcase } from '@fortawesome/free-solid-svg-icons/faBriefcase'
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons/faGraduationCap'
import { useI18n } from '../../i18n'
import { ResumeSection } from './ResumeSection'

/** Últimos cargos, com o atual aberto por padrão. */
export function ExperienceSection() {
  const { t, data } = useI18n()

  return (
    <ResumeSection
      id="experiencia"
      title={t.resume.experienceTitle}
      icon={faBriefcase}
      items={data.experiences}
      currentLabel={t.resume.currentBadge}
      tagsLabel={t.resume.techTagsLabel}
      openFirst
    />
  )
}

/** Graduações e formação técnica, logo abaixo da experiência. */
export function EducationSection() {
  const { t, data } = useI18n()

  return (
    <ResumeSection
      id="formacao"
      title={t.resume.educationTitle}
      icon={faGraduationCap}
      items={data.education}
      currentLabel={t.resume.inProgressBadge}
      tagsLabel={t.resume.studyTagsLabel}
    />
  )
}
