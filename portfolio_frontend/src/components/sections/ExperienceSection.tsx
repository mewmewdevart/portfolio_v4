import { faBriefcase } from '@fortawesome/free-solid-svg-icons/faBriefcase'
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons/faGraduationCap'
import { education, experiences } from '../../data/site'
import { ResumeSection } from './ResumeSection'

/** Últimos cargos, com o atual aberto por padrão. */
export function ExperienceSection() {
  return <ResumeSection id="experiencia" title="Experiência" icon={faBriefcase} items={experiences} openFirst />
}

/** Graduações e formação técnica, logo abaixo da experiência. */
export function EducationSection() {
  return (
    <ResumeSection
      id="formacao"
      title="Formação"
      icon={faGraduationCap}
      items={education}
      currentLabel="Em andamento"
      tagsLabel="Áreas de estudo"
    />
  )
}
