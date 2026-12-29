declare module 'virtual:projects' {
  import type { ProjectsBySection } from './index'

  const projects: ProjectsBySection
  export default projects
}

declare module 'virtual:projects/pt-BR' {
  import type { ProjectsBySection } from './index'

  const projects: ProjectsBySection
  export default projects
}

declare module 'virtual:projects/en' {
  import type { ProjectsBySection } from './index'

  const projects: ProjectsBySection
  export default projects
}
