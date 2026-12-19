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

    const showTestimonial = (index) => {
        currIndex = (index + testimonials.length) % testimonials.length

        testimonials.forEach((testimonial, i) => {
            const isActive = i === currIndex

            testimonial.classList.toggle('hidden', !isActive)
            testimonial.setAttribute('aria-hidden', String(!isActive))
        })

        dots.forEach((dot, i) => {
            const isActive = i === currIndex

            dot.classList.toggle('bg-gold', isActive)
            dot.classList.toggle('bg-neutral-600', !isActive)
            dot.setAttribute('aria-current', String(isActive))
        })

        if(counter) {
            counter.textContent = `${currIndex + 1} / ${testimonials.length}`
        }
    }

    prevButton.addEventListener('click', () => {
        showTestimonial(currIndex - 1)
    })

    nextButton.addEventListener('click', () => {
        showTestimonial(currIndex + 1)
    })

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index)
        })
    })

    showTestimonial(0)
}