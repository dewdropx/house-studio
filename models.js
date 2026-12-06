export class Lesson {
    constructor(name, price, description) {
        this.name = name;
        this.price = price;
        this.description = description;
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