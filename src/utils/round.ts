export type RoundMode = 'study' | 'exam'

/** A round of questions. While it is not finished it is saved with the progress of the exam */
export type Round = {
    id: string
    mode: RoundMode
    /** Questions of the round, in the order they are asked */
    numbers: string[]
    /** Position of the current question */
    index: number
    /** Questions answered wrong so far */
    failed: string[]
}

export const EXAM_QUESTIONS = 30
const BATCH_SIZE = 50

export const createId = (): string => {
    // Browsers only offer randomUUID on https and localhost
    return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export const createRound = (numbers: string[], mode: RoundMode = 'study'): Round => ({
    id: createId(),
    mode,
    numbers,
    index: 0,
    failed: [],
})

export const shuffle = <T>(items: T[]): T[] => {
    const shuffled = [...items]

    for (let last = shuffled.length - 1; last > 0; last--) {
        const other = Math.floor(Math.random() * (last + 1))
        ;[shuffled[last], shuffled[other]] = [shuffled[other], shuffled[last]]
    }

    return shuffled
}

/** Questions in groups of 50, in order. The last group has the ones that are left */
export const getBatches = (numbers: string[]): string[][] => {
    return Array.from({ length: Math.ceil(numbers.length / BATCH_SIZE) }, (_, index) =>
        numbers.slice(index * BATCH_SIZE, (index + 1) * BATCH_SIZE),
    )
}

/** Random questions of an exam simulation, or all of them if there are not enough */
export const createExamRound = (numbers: string[]): Round => {
    return createRound(shuffle(numbers).slice(0, EXAM_QUESTIONS), 'exam')
}

/** Points out of 100: every correct answer is worth 100 / number of questions */
export const getPoints = ({ numbers, failed }: Pick<Round, 'numbers' | 'failed'>): number => {
    return ((numbers.length - failed.length) * 100) / numbers.length
}
