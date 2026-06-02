export function initSmoothScrolling() {
  if (typeof window === 'undefined') return

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    const anchorElement = anchor as HTMLAnchorElement
    anchorElement.addEventListener('click', function (e) {
      e.preventDefault()
      const href = this.getAttribute('href')
      if (href) {
        const targetElement = document.querySelector(href)
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
          })
        }
      }
    })
  })
}

export function initParallaxEffect() {
  if (typeof window === 'undefined') return

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset
    const heroImage = document.querySelector('.parallax-hero')
    if (heroImage) {
      ;(heroImage as HTMLElement).style.transform = `translateY(${scrolled * 0.4}px)`
    }
  })
}

export function initFadeInObserver() {
  if (typeof window === 'undefined') return

  const observerOptions = {
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('opacity-100', 'translate-y-0')
        entry.target.classList.remove('opacity-0', 'translate-y-10')
      }
    })
  }, observerOptions)

  document.querySelectorAll('section > div').forEach((el) => {
    el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10')
    observer.observe(el)
  })
}
