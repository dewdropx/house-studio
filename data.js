import {Lesson, Teacher, Package} from './models.js'

export const lessons = [
    new Lesson(
        'Guitar',
        'Acoustic and electric guitar for beginners to advanced players.',
        45
    ),
    new Lesson(
        'Piano',
        'Classical and contemporary piano with technique, theory, and repertoire.',
        50
    ),
    new Lesson(
        'Vocals',
        'Build confidence, range, and control with one to one vocal coaching.',
        45
    ),
    new Lesson(
        'Drums',
        'Learn rhythm, coordination, and grooves across rock, pop, and jazz.',
        55
    ),
]

export const teachers = [
    new Teacher(
        'Daniel Brooks',
        'Guitar - acoustic and electric, 10 years teaching experience',
        'images/daniel.jpg',
        'Daniel Brooks, guitar teacher at House Studio'
    ),
    new Teacher(
        'Eleanor Hayes',
        'Piano - classical and contemporary, patient with beginners',
        'images/eleanor.jpg',
        'Eleanor Hayes, piano teacher at House Studio'
    ),
    new Teacher(
        'Priya Sharma',
        'Vocals - performance coach, all ages',
        'images/priya.jpg',
        'Priya Sharma, vocal coach at House Studio'
    ),
]

export const packages = [
    new Package(
        'Single',
        1,
        0,
        'One lesson, no commitment. A good way to meet a teacher first.'
    ),
    new Package(
        'Starter',
        4,
        5,
        '4 lessons per month, ideal for beginners getting started.'
    ),
    new Package(
        'Standard',
        8,
        10,
        '8 lessons per month, perfect for consistent learning and progress.'
    ),
    new Package(
        'Premium',
        12,
        15,
        '12 lessons per month, for dedicated students looking to accelerate their progress.'
    ),
]