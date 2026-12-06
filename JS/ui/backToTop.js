export const setupBackToTop = () => {
    const button = document.createElement("button")

    button.type = "button"
    button.textContent = "↑"
    button.setAttribute("aria-label", "Back to top")
    button.className = "hidden fixed bottom-6 right-6 z-20 bg-gold text-ink text-xl rounded-full w-11 h-11 shadow hover:bg-golddark"

    window.addEventListener('scroll', () => {
        button.classList.toggle("hidden", window.scrollY < 300)
    })

    button.addEventListener('click', () => {
        window.scrollTo({top: 0, behavior: "smooth"})
    })

    document.body.append(button)
}