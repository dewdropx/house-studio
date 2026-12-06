export const setupMenu = () => {
    const menuButton = document.querySelector("#menu-toggle");
    const mainNav = document.querySelector("#main-nav");

    if(!menuButton || !mainNav) return

    menuButton.addEventListener('click', () => {
        const flag = mainNav.classList.toggle("hidden")
        menuButton.setAttribute("aria-expanded", String(!flag))
    })
}