export const setupScrollReveal = () => {
    const elements = document.querySelectorAll('[data-reveal]')
    if(!elements.length) return

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches

    if(prefersReducedMotion) return

    document.documentElement.classList.add('reveal-ready')

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if(entry.isIntersecting) {
                entry.target.classList.add('is-visible')
                observer.unobserve(entry.target)
            }
        })
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    })

    elements.forEach((element) => {
        observer.observe(element)
    })
}