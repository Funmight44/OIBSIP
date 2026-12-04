document.documentElement.classList.add('js-motion')

const menuButton = document.querySelector('.menu-toggle')
const navigation = document.querySelector('#primary-navigation')
const backToTopButton = document.querySelector('.back-to-top')
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function closeNavigation() {
  if (!menuButton || !navigation) return
  menuButton.setAttribute('aria-expanded', 'false')
  menuButton.setAttribute('aria-label', 'Open navigation')
  navigation.classList.remove('is-open')
}

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true'
    menuButton.setAttribute('aria-expanded', String(!isOpen))
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation')
    navigation.classList.toggle('is-open', !isOpen)
  })

  navigation.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) closeNavigation()
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNavigation()
  })
}

if (backToTopButton) {
  const updateBackToTop = () => {
    backToTopButton.hidden = window.scrollY < 600
  }

  window.addEventListener('scroll', updateBackToTop, { passive: true })
  updateBackToTop()
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  })
}

const revealElements = document.querySelectorAll('.reveal')

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((element) => element.classList.add('is-visible'))
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 },
  )

  revealElements.forEach((element) => revealObserver.observe(element))
}
