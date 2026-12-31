/** A study round. It travels in the history state, so reloading the page does not lose it */
export type Round = {
    /** Questions of the round, in the order they are asked */
    numbers: string[]
    /** Position of the current question */
    index: number
    /** Questions answered wrong so far */
    failed: string[]
}

export const createRound = (numbers: string[]): Round => ({ numbers, index: 0, failed: [] })

export const shuffle = <T>(items: T[]): T[] => {
    const shuffled = [...items]

    for (let last = shuffled.length - 1; last > 0; last--) {
        const other = Math.floor(Math.random() * (last + 1))
        ;[shuffled[last], shuffled[other]] = [shuffled[other], shuffled[last]]
    }

    return shuffled
}

/** Points out of 100: every correct answer is worth 100 / number of questions */
export const getPoints = ({ numbers, failed }: Round): number => {
    return ((numbers.length - failed.length) * 100) / numbers.length
}
