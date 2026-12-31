import type { Question } from './loadExam'

/**
 * What the user answers: the chosen keys or, when there are groups, one key per group.
 * Groups go by position because their names change with the language.
 */
export type Response = string[]

export type Control = 'single' | 'multiple' | 'sortable' | 'draggable' | 'statements' | 'groups'

/** The control that a question needs, from its type and the shape of its answer */
export const getControl = ({ options, answer }: Question): Control => {
    if (typeof answer === 'string') return 'single'
    if (Array.isArray(answer)) return options.type === 'sortable' ? 'sortable' : 'multiple'
    if (options.type === 'draggable') return 'draggable'

    return Object.values(answer).every((value) => typeof value === 'boolean') ? 'statements' : 'groups'
}

/** The correct answer, in the same format as the response */
export const getSolution = ({ answer }: Question): Response => {
    if (typeof answer === 'string') return [answer]

    return Array.isArray(answer) ? answer : Object.values(answer).map(String)
}

const hasGroups = ({ answer }: Question) => typeof answer === 'object' && !Array.isArray(answer)

export const getEmptyResponse = (question: Question): Response => {
    return hasGroups(question) ? getSolution(question).map(() => '') : []
}

export const isComplete = (response: Response): boolean => {
    return response.length > 0 && response.every(Boolean)
}

/** Correct parts and total: one part per group, or a single one if there are no groups */
export const grade = (question: Question, response: Response): { correct: number; total: number } => {
    const solution = getSolution(question)

    if (hasGroups(question)) {
        return {
            correct: solution.filter((key, index) => key === response[index]).length,
            total: solution.length,
        }
    }

    const isSortable = getControl(question) === 'sortable'
    const isCorrect =
        response.length === solution.length &&
        solution.every((key, index) => (isSortable ? response[index] === key : response.includes(key)))

    return { correct: Number(isCorrect), total: 1 }
}
