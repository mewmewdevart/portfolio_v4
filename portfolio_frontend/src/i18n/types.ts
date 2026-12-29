import type { BioLink } from '../data/links'
import type {
  ExperienceItem,
  NavItem,
  ProjectCategory,
  ProjectKind,
  ShowcaseSectionId,
  SkillGroup,
} from '../types'

export interface LocaleUiMessages {
  skipLink: string
  languageSwitcher: {
    groupLabel: string
    switchTo: (label: string) => string
  }
  header: {
    homeAriaLabel: string
    mainNavLabel: string
    mobileNavLabel: string
    contactCta: string
    openMenu: string
    closeMenu: string
  }
  hero: {
    sectionAriaLabel: string
    grumpyMessage: string
    calmMessage: string
    hintTouch: string
    hintClick: string
    mascotAriaGrumpy: string
    mascotAriaIdle: string
  }
  about: {
    profilePhotoLabel: (name: string) => string
  }
  resume: {
    experienceTitle: string
    educationTitle: string
    currentBadge: string
    inProgressBadge: string
    techTagsLabel: string
    studyTagsLabel: string
    downloadResume: string
    resumeUnavailable: string
  }
  showcase: {
    viewMore: string
    viewAllAriaLabel: (count: number, sectionTitle: string) => string
    cardViewDetailsAria: (title: string) => string
    cardOpenExternalAria: (title: string) => string
    sectionLabels: Record<ProjectCategory, string>
    sectionMeta: Record<ShowcaseSectionId, { title: string; subtitle: string }>
    projectKinds: Record<ProjectKind, string>
  }
  projectsPage: {
    backToHome: string
    allProjectsTitle: string
    allProjectsSubtitle: string
    projectCount: (count: number) => string
    filterNavLabel: string
    filterAll: string
  }
  projectDetail: {
    notFoundEyebrow: string
    notFoundTitle: string
    notFoundDescription: string
    notFoundBackCta: string
    breadcrumbLabel: string
    breadcrumbHome: string
    categoryAndTechLabel: string
    resultsLabel: string
    toc: {
      heading: string
      sobre: string
      desafio: string
      decisoes: string
      telas: string
      entregas: string
      aprendizados: string
    }
    sections: {
      overview: string
      toolsUsed: string
      problem: string
      decisions: string
      considered: string
      choice: string
      screens: string
      highlights: string
      reflection: string
    }
    meta: {
      asideLabel: string
      context: string
      role: string
      category: string
      year: string
      viewProject: string
      viewCode: string
      extraLinks: string
      seeAlso: string
    }
    pager: {
      navLabel: string
      previous: string
      nextProject: string
      backToSection: (sectionTitle: string) => string
    }
    lightbox: {
      defaultTitle: string
      closeAriaLabel: string
      zoomImageAria: (label: string) => string
    }
  }
  footer: {
    titlePrefix: string
    titleHighlight: string
    titleSuffix: string
    description: string
  }
  emailPill: {
    copiedAria: string
    copyAria: (email: string) => string
    sendAria: (email: string) => string
    copied: string
    copyError: string
    copy: string
    send: string
    statusCopied: string
    statusError: string
  }
  socialLinks: {
    listAriaLabel: string
  }
  copyright: {
    allRightsReserved: string
  }
  backToTop: {
    ariaLabel: string
  }
  linksPage: {
    shareButtonAria: string
    navAriaLabel: (name: string) => string
    whereToFindMe: string
    emailCalloutPrefix: string
    emailCalloutHighlight: string
    emailCalloutSuffix: string
    emailCalloutDescription: string
  }
  shareModal: {
    title: string
    closeAria: string
    copyLinkAria: string
    copiedLinkAria: string
    copyLink: string
    copied: string
    copyError: string
    shareWhatsappAria: string
    shareEmailAria: string
    shareLinkedInAria: string
    emailLabel: string
    statusCopied: string
    statusError: string
  }
}

export interface LocaleSeoMessages {
  homeTitle: string
  homeDescription: string
  homeOgDescription: string
  homeOgImageAlt: string
  personDescription: string
  personAward: string
  websiteDescription: string
  projectsListName: string
  projectsIndexTitle: string
  projectsIndexDescription: string
  projectsIndexOgDescription: string
  projectsIndexOgImageAlt: string
  projectsCollectionName: string
  linksTitle: string
  linksDescription: string
  notFoundTitle: string
  notFoundDescription: string
  breadcrumbHome: string
  breadcrumbProjects: string
}

export interface LocaleSiteData {
  siteMeta: {
    role: string
    location: string
  }
  navItems: NavItem[]
  mascotMessages: readonly string[]
  profile: {
    bio: readonly string[]
  }
  skillGroups: SkillGroup[]
  experiences: ExperienceItem[]
  education: ExperienceItem[]
  linksProfile: {
    name: string
    handle: string
    tagline: string
  }
  bioLinks: BioLink[]
}

export interface LocaleBundle {
  ui: LocaleUiMessages
  data: LocaleSiteData
  seo: LocaleSeoMessages
}
