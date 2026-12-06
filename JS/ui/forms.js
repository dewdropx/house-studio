export const setupForms = () => {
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