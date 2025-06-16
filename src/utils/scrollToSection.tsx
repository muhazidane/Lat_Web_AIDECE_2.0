// utils/scrollToSection.ts

const smoothScrollTo = (element: HTMLElement, offset: number = 100) => {
  const duration = 500 // Fixed duration
  const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset
  const startPosition = window.pageYOffset
  const distance = targetPosition - startPosition
  let startTime: number | null = null

  const easeInOutQuad = (time: number, start: number, change: number, duration: number) => {
    time /= duration / 2
    if (time < 1) return (change / 2) * time * time + start
    time--
    return (-change / 2) * (time * (time - 2) - 1) + start
  }

  const animation = (currentTime: number) => {
    if (startTime === null) startTime = currentTime
    const timeElapsed = currentTime - startTime
    const run = easeInOutQuad(timeElapsed, startPosition, distance, duration)
    window.scrollTo(0, run)
    if (timeElapsed < duration) requestAnimationFrame(animation)
  }

  requestAnimationFrame(animation)
}

export const scrollToSection = (sectionId: string, offset: number = 100) => {
  const element = document.getElementById(sectionId)
  if (element) {
    smoothScrollTo(element, offset)
  }
}
