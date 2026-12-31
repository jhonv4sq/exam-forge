import { createProgress, type ExamProgress } from './progress'

/** Why the saved progress cannot be used: broken data, a newer version of it, or no access to it */
export type StorageProblem = 'damaged' | 'unsupported' | 'unavailable'

export type StoredProgress = {
    /** Empty if there is a problem */
    progress: ExamProgress
    problem?: StorageProblem
    /** The user chose to go on without saving: it is lost when the page is closed or reloaded */
    isUnsaved?: boolean
}

export class StorageError extends Error {}

const getKey = (exam: string) => `exam-forge:progress:v1:${encodeURIComponent(exam)}`

type Data = Record<string, unknown>

const isObject = (value: unknown): value is Data => {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
}
const isCount = (value: unknown): value is number => Number.isInteger(value) && Number(value) >= 0
const isId = (value: unknown): value is string => typeof value === 'string' && value !== ''
const isIds = (value: unknown): value is string[] => Array.isArray(value) && value.every(isId)
const isMoment = (value: unknown) => typeof value === 'string' && !Number.isNaN(Date.parse(value))
const isDay = (value: unknown) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && isMoment(value)
const isMode = (value: unknown) => value === 'study' || value === 'exam'

const isQuestion = (value: unknown, number: string): boolean => {
    if (!isObject(value)) return false

    const { attempts, correctAnswers, incorrectAnswers, assistedAnswers } = value

    return (
        value.questionId === number &&
        isCount(correctAnswers) &&
        isCount(incorrectAnswers) &&
        isCount(assistedAnswers) &&
        attempts === correctAnswers + incorrectAnswers + assistedAnswers &&
        isCount(value.consecutiveCorrect) &&
        ['correct', 'incorrect', 'assisted'].includes(String(value.lastOutcome)) &&
        isMoment(value.lastAttemptAt) &&
        (value.lastQualifyingDate === null || isDay(value.lastQualifyingDate)) &&
        isDay(value.nextReviewDate)
    )
}

const isActiveRound = (value: unknown): boolean => {
    if (!isObject(value) || !isIds(value.numbers) || !Array.isArray(value.attempts)) return false

    const { numbers, attempts, nextIndex } = value

    return (
        isId(value.id) &&
        isMode(value.mode) &&
        nextIndex === attempts.length &&
        attempts.length < numbers.length &&
        attempts.every(
            (attempt: unknown, position) =>
                isObject(attempt) &&
                attempt.position === position &&
                attempt.questionId === numbers[position] &&
                typeof attempt.isCorrect === 'boolean' &&
                typeof attempt.assisted === 'boolean' &&
                isCount(attempt.correctPoints) &&
                isCount(attempt.totalPoints) &&
                isMoment(attempt.answeredAt),
        ) &&
        isMoment(value.startedAt) &&
        isMoment(value.updatedAt)
    )
}

const isFinishedRound = (value: unknown): boolean => {
    return (
        isObject(value) &&
        isId(value.id) &&
        isMode(value.mode) &&
        isIds(value.numbers) &&
        value.numbers.length > 0 &&
        isIds(value.failed) &&
        isIds(value.assisted) &&
        isMoment(value.startedAt) &&
        isMoment(value.completedAt) &&
        isCount(value.correctCount) &&
        Number.isFinite(value.score)
    )
}

const isProgress = (value: Data, exam: string): boolean => {
    return (
        value.exam === exam &&
        isMoment(value.updatedAt) &&
        isObject(value.questions) &&
        Object.entries(value.questions).every(([number, question]) => isQuestion(question, number)) &&
        (value.activeRound === null || isActiveRound(value.activeRound)) &&
        Array.isArray(value.history) &&
        value.history.every(isFinishedRound)
    )
}

const parse = (text: string | null, exam: string): StoredProgress => {
    const progress = createProgress(exam)

    if (text === null) return { progress }

    try {
        const value: unknown = JSON.parse(text)

        if (!isObject(value)) return { progress, problem: 'damaged' }
        if (value.version !== 1) {
            return { progress, problem: isCount(value.version) ? 'unsupported' : 'damaged' }
        }

        return isProgress(value, exam)
            ? { progress: value as unknown as ExamProgress }
            : { progress, problem: 'damaged' }
    } catch {
        return { progress, problem: 'damaged' }
    }
}

// What was read last, so the same text always gives the same object
const cache = new Map<string, { text: string | null | undefined; stored: StoredProgress }>()
const unsaved = new Map<string, StoredProgress>()
const listeners = new Set<() => void>()

const notify = () => listeners.forEach((listener) => listener())

/** Calls the listener when the progress changes, also from another tab */
export const subscribe = (listener: () => void) => {
    listeners.add(listener)
    window.addEventListener('storage', listener)

    return () => {
        listeners.delete(listener)
        window.removeEventListener('storage', listener)
    }
}

export const loadProgress = (exam: string): StoredProgress => {
    const inMemory = unsaved.get(exam)
    if (inMemory) return inMemory

    let text: string | null | undefined
    try {
        text = localStorage.getItem(getKey(exam))
    } catch {
        // Undefined: the browser does not give access
    }

    const cached = cache.get(exam)
    if (cached && cached.text === text) return cached.stored

    const stored: StoredProgress =
        text === undefined
            ? { progress: createProgress(exam), problem: 'unavailable' }
            : parse(text, exam)
    cache.set(exam, { text, stored })

    return stored
}

/** Changes the latest saved progress. Throws a StorageError, without changing anything, if it cannot be saved */
export const updateProgress = (exam: string, change: (progress: ExamProgress) => ExamProgress) => {
    const { progress, problem, isUnsaved } = loadProgress(exam)
    // Data that cannot be read is never overwritten
    if (problem) throw new StorageError(problem)

    const changed = change(progress)
    if (changed === progress) return

    if (isUnsaved) {
        unsaved.set(exam, { progress: changed, isUnsaved })
    } else {
        try {
            localStorage.setItem(getKey(exam), JSON.stringify(changed))
        } catch (cause) {
            throw new StorageError('The progress could not be saved', { cause })
        }
    }

    notify()
}

/** From now on, and until the page is closed or reloaded, the progress of the exam is not saved */
export const continueWithoutSaving = (exam: string) => {
    unsaved.set(exam, { progress: loadProgress(exam).progress, isUnsaved: true })
    notify()
}

/** Deletes the progress of this exam only */
export const resetProgress = (exam: string) => {
    try {
        localStorage.removeItem(getKey(exam))
    } catch (cause) {
        throw new StorageError('The progress could not be deleted', { cause })
    }

    unsaved.delete(exam)
    notify()
}
