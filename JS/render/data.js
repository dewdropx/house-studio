import {Lesson, Teacher, Package} from '../../models.js'

const data = await fetch("data.json").then((response) => response.json())

export const lessons = data.lessons.map((item) => new Lesson(item.name, item.price, item.description))
export const teachers = data.teachers.map((item) => new Teacher(item.name, item.specialty, item.image, item.alt))
export const packages = data.packages.map((item) => new Package(item.name, item.lessonCount, item.discountPercent, item.description))