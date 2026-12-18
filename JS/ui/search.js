import {debounce} from '../utils/debounce.js'

const escapeHtml = (text) => text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")

const highlight = (text, term) => {
    if(!term) return escapeHtml(text)

    const lower = text.toLowerCase()
    let result = ""
    let start = 0
    let index = lower.indexOf(term)

    while(index !== -1) {
        const end = index + term.length

        result += escapeHtml(text.slice(start, index))
        result += `<mark class="bg-gold text-ink rounded px-0.5">${escapeHtml(text.slice(index, end))}</mark>`

        start = end
        index = lower.indexOf(term, start)
    }

    return result + escapeHtml(text.slice(start))
}

export const setupSearch = () => {
    const input = document.querySelector("#lesson-search")
    const tableBody = document.querySelector("#lessons-table-body")
    const emptyNote = document.querySelector("#lesson-empty")

    if(!input || !tableBody || !emptyNote) return

    const rows = Array.from(tableBody.rows)

    rows.forEach((row) => {
        row.cells[0].dataset.original = row.cells[0].textContent
        row.cells[1].dataset.original = row.cells[1].textContent
    })

    const filterRows = () => {
        const term = input.value.trim().toLowerCase()
        let visible = 0

        rows.forEach((row) => {
            const name = row.cells[0].dataset.original
            const description = row.cells[1].dataset.original
            const match = (name + " " + description).toLowerCase().includes(term)

            row.cells[0].innerHTML = highlight(name, term)
            row.cells[1].innerHTML = highlight(description, term)

            row.classList.toggle("hidden", !match)
            if(match) visible++
        })
        
        emptyNote.classList.toggle("hidden", visible > 0)
    }

    input.addEventListener('input', debounce(filterRows, 250))
}