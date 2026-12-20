export const setupTestimonialSlider = () => {
    const slider = document.querySelector('#testimonial-slider')
    if(!slider) return

    const testimonials = Array.from(
        slider.querySelectorAll('[data-testimonial]')
    )

    const prevButton = slider.querySelector('#testimonial-prev')
    const nextButton = slider.querySelector('#testimonial-next')
    const dots = Array.from(
        slider.querySelectorAll('[data-slide]')
    )
    const counter = slider.querySelector('#testimonial-counter')

    if(!testimonials.length || !prevButton || !nextButton) return

    let currIndex = 0
    let isAnimating = false

    const showTestimonial = (index, direction = 1) => {
        if(isAnimating) return

        const nextIndex = (index + testimonials.length) % testimonials.length
        if(nextIndex == currIndex) return

        const current = testimonials[currIndex]
        const next = testimonials[nextIndex]

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        next.classList.remove('hidden')

        current.setAttribute('aria-hidden', 'true')
        next.setAttribute('aria-hidden', 'false')

        currIndex = nextIndex

        dots.forEach((dot, i) => {
            const isActive = i === currIndex

            dot.classList.toggle('bg-gold', isActive)
            dot.classList.toggle('bg-neutral-600', !isActive)
            dot.setAttribute('aria-current', String(isActive))
        })

        if(counter) {
            counter.textContent = `${currIndex + 1} / ${testimonials.length}`
        }

        if(prefersReducedMotion || typeof current.animate !== 'function') {
            current.classList.add('hidden')
            return
        }

        isAnimating = true
        const duration = 350

        const outgoing = current.animate([
            {
                transform: 'translateX(0)',
                opacity: 1
            },
            {
                transform: `translateX(${-direction * 40}px)`,
                opacity: 0
            }
        ], {
            duration,
            easing: 'ease-in-out',
            fill: 'both'
        })

        const incoming = next.animate([
            {
                transform: `translateX(${direction * 40}px)`,
                opacity: 0
            },
            {
                transform: 'translateX(0)',
                opacity: 1
            }
        ], {
            duration,
            easing: 'ease-in-out',
            fill: 'both'
        })

        Promise.all([outgoing.finished, incoming.finished])
            .then(() => {
                current.classList.add('hidden')

                outgoing.cancel()
                incoming.cancel()

                isAnimating = false
            })
            .catch(() => {
                current.classList.add('hidden')
                isAnimating = false
            })
    }

    prevButton.addEventListener('click', () => {
        showTestimonial(currIndex - 1, -1)
    })

    nextButton.addEventListener('click', () => {
        showTestimonial(currIndex + 1, 1)
    })

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index)
        })
    })

    showTestimonial(0)
}