import {lessons, teachers} from './data.js'

const lowestPrice = Math.min(...lessons.map((lesson) => lesson.price))

const priceCell = (lesson) => {
    const badge = lesson.price === lowestPrice ? '<span class="ml-2 bg-gold text-ink text-xs font-semibold px-2 py-0.5 rounded">Best value</span>' : ''

    return `$${lesson.price}${badge}`
}

const renderLessons = () => {
    const tableBody = document.querySelector('#lessons-table-body')
    if (!tableBody) return

    tableBody.innerHTML = lessons.map((lesson) => `
        <tr class="even:bg-cream">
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

renderLessons()
renderTeachers()