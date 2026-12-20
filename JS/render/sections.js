import {lessons, teachers, packages} from './data.js'
import {getLowestPrice, priceCell, lessonWord} from '../utils/price.js'

export const renderLessons = () => {
    const tableBody = document.querySelector('#lessons-table-body')
    if (!tableBody) return

    const lowestPrice = getLowestPrice(lessons)

    tableBody.innerHTML = lessons.map((lesson) => `
        <tr class= "even:bg-cream">
            <th scope="row" class="text-left px-4 py-3 border-b border-neutral-100">${lesson.name}</th>
            <td class="text-left px-4 py-3 border-b border-neutral-100">${lesson.description}</td>
            <td class="text-left px-4 py-3 border-b border-neutral-100">${priceCell(lesson, lowestPrice)}</td>
        </tr>
    `).join('')
}

export const renderTeachers = () => {
    const grid = document.querySelector('#teachers-grid')
    if (!grid) return

    grid.insertAdjacentHTML('beforeend', teachers.map((teacher) => `
        <figure data-reveal class="bg-white rounded-xl p-6 shadow m-0">
            <img src="${teacher.image}" alt="${teacher.alt}" loading="lazy" class="block w-full aspect-[5/4] object-cover rounded-lg mb-4">
            <figcaption>
                <h3 class="text-xl font-semibold mb-2">${teacher.name}</h3>
                <p class="text-muted m-0">
                    ${teacher.specialty}
                </p>
            </figcaption>
        </figure>
    `).join(''))
}

export const renderPackages = () => {
    const grid = document.querySelector('#packages-grid')
    if (!grid) return

    grid.innerHTML = packages.map((pakage) => `
        <article data-reveal class="bg-white rounded-xl p-6 shadow">
            <h3 class="text-xl font-semibold mb-2">${pakage.name}</h3>
            <p class="text-gold font-semibold mb-2">
                ${pakage.lessonCount} ${lessonWord(pakage.lessonCount)}
                ${pakage.discountPercent > 0 ? ` - ${pakage.discountPercent}% off` : ''}
            </p>
            <p class="text-muted m-0">${pakage.description}</p>
        </article>
    `).join('')
}

export const renderCalculator = () => {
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