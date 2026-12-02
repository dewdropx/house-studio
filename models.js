export class Lesson {
    constructor(name, description, price) {
        this.name = name;
        this.description = description;
        this.price = price;
    }

    get priceLabel() {
        return `$${this.price}`
    }
}

export class Teacher {
    constructor(name, specialty, image, alt) {
        this.name = name;
        this.specialty = specialty;
        this.image = image;
        this.alt = alt;
    }
}

export class Package {
    constructor(name, lessonCount, discountPercent, description) {
        this.name = name;
        this.lessonCount = lessonCount;
        this.discountPercent = discountPercent;
        this.description = description;
    }

    priceFor(lesson) {
        const total = lesson.price * this.lessonCount
        const discount = (this.discountPercent / 100) * total

        return total - discount
    }
}