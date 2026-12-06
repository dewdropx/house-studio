import {Lesson, Teacher, Package} from './models.js'

const data = await fetch("data.json").then((response) => response.json())
const lessons = data.lessons.map((item) => new Lesson(item.name, item.price, item.description))
const teachers = data.teachers.map((item) => new Teacher(item.name, item.specialty, item.image, item.alt))
const packages = data.packages.map((item) => new Package(item.name, item.lessonCount, item.discountPercent, item.description))
const lowestPrice = Math.min(...lessons.map((lesson) => lesson.price))

const priceCell = (lesson) => {
    const badge = lesson.price === lowestPrice ? '<span class="ml-2 bg-gold text-ink text-xs font-semibold px-2 py-0.5 rounded">Best value</span>' : ''

    return `${lesson.priceLabel}${badge}`
}

const renderLessons = () => {
    const tableBody = document.querySelector('#lessons-table-body')
    if (!tableBody) return

    tableBody.innerHTML = lessons.map((lesson) => `
        <tr class= "even:bg-cream">
            <th scope="row" class="text-left px-4 py-3 border-b border-neutral-100">${lesson.name}</th>
            <td class="text-left px-4 py-3 border-b border-neutral-100">${lesson.description}</td>
            <td class="text-left px-4 py-3 border-b border-neutral-100">${priceCell(lesson)}</td>
        </tr>
    `).join('')
}

const renderTeachers = () => {
    const grid = document.querySelector('#teachers-grid')
    if (!grid) return

    grid.insertAdjacentHTML('beforeend', teachers.map((teacher) => `
        <figure class="bg-white rounded-xl p-6 shadow m-0">
            <img src="${teacher.image}" alt="${teacher.alt}" class="block w-full aspect-[3/4] object-cover rounded-lg mb-4">
            <figcaption>
                <h3 class="text-xl font-semibold mb-2">${teacher.name}</h3>
                <p class="text-muted m-0">
                    ${teacher.specialty}
                </p>
            </figcaption>
        </figure>
    `).join(''))
}

const lessonWord = (count) => count === 1 ? 'lesson' : 'lessons'

const renderPackages = () => {
    const grid = document.querySelector('#packages-grid')
    if (!grid) return

    grid.innerHTML = packages.map((pakage) => `
        <article class="bg-white rounded-xl p-6 shadow">
            <h3 class="text-xl font-semibold mb-2">${pakage.name}</h3>
            <p class="text-gold font-semibold mb-2">
                ${pakage.lessonCount} ${lessonWord(pakage.lessonCount)}
                ${pakage.discountPercent > 0 ? ` - ${pakage.discountPercent}% off` : ''}
            </p>
            <p class="text-muted m-0">${pakage.description}</p>
        </article>
    `).join('')
}

const renderCalculator = () => {
    const lessonSelect = document.querySelector('#calc-lesson')
    const packageSelect = document.querySelector('#calc-package')

    if (!lessonSelect || !packageSelect) return

    lessons.forEach((lesson, index) => {
        lessonSelect.innerHTML += `
            <option value="${index}">${lesson.name}</option>
        `
    })

    packages.forEach((pakage, index) => {
        packageSelect.innerHTML += `
            <option value="${index}">${pakage.name}</option>
        `
    })

    const updateTotal = () => {
        const lesson = lessons[Number(lessonSelect.value)]
        const pakage = packages[Number(packageSelect.value)]

        const total = pakage.priceFor(lesson)
        const saving = lesson.price * pakage.lessonCount - total

        document.querySelector('#calc-total').textContent = `Total: $${total.toFixed(2)} (you save $${saving.toFixed(2)})`
    }

    lessonSelect.addEventListener('change', updateTotal)
    packageSelect.addEventListener('change', updateTotal)

    updateTotal()
}

const setupMenu = () => {
    const menuButton = document.querySelector("#menu-toggle");
    const mainNav = document.querySelector("#main-nav");

    if(!menuButton || !mainNav) return

    menuButton.addEventListener('click', () => {
        const flag = mainNav.classList.toggle("hidden")
        menuButton.setAttribute("aria-expanded", String(!flag))
    })
}

const setupForms = () => {
    const forms = document.querySelectorAll("form")

    forms.forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault()
            form.reset()

            const oldNote = form.querySelector(".form-note")
            if(oldNote) oldNote.remove()

            const note = document.createElement("p")
            note.className = "form-note text-green-700 font-semibold mt-3"
            note.textContent = "Demo only: the form passed validation. No message was sent."

            form.append(note)
        })
    })
}

const setupBackToTop = () => {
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

renderLessons()
renderTeachers()
renderPackages()
renderCalculator()
setupMenu()
setupForms()
setupBackToTop()