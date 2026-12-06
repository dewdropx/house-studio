export const getLowestPrice = (lessons) => Math.min(...lessons.map((lesson) => lesson.price))

export const priceCell = (lesson, lowestPrice) => {
    const badge = lesson.price === lowestPrice ? '<span class="ml-2 bg-gold text-ink text-xs font-semibold px-2 py-0.5 rounded">Best value</span>' : ''

    return `${lesson.priceLabel}${badge}`
}

export const lessonWord = (count) => count === 1 ? 'lesson' : 'lessons'