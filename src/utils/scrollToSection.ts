
export const scrollToSection = (sectionId: string) => {
  if (sectionId === '#') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const element = document.querySelector<HTMLElement>(sectionId)
  if (!element) return

  // Keep section title visible below the fixed navigation.
  const navOffset = 90
  const targetY = element.getBoundingClientRect().top + window.scrollY - navOffset
  window.scrollTo({ top: Math.max(targetY, 0), behavior: 'smooth' })
}
