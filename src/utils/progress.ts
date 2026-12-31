import { getPoints, type Round, type RoundMode } from './round'

export type QuestionStatus = 'pending' | 'learning' | 'mastered'
export type AttemptOutcome = 'correct' | 'incorrect' | 'assisted'

export type AnswerResult = {
    isCorrect: boolean
    correctPoints: number
    totalPoints: number
    /** The solution was seen before answering */
    assisted: boolean
}

/** Days are local dates (YYYY-MM-DD) and moments are ISO dates in UTC */
export type QuestionProgress = {
    questionId: string
    /** Sum of the three counters below */
    attempts: number
    correctAnswers: number
    incorrectAnswers: number
    /** Answers after seeing the solution, right or wrong */
    assistedAnswers: number
    /** Correct answers without help, on different days, since the last mistake */
    consecutiveCorrect: number
    lastOutcome: AttemptOutcome
    lastAttemptAt: string
    /** Day of the last answer that counted for consecutiveCorrect */
    lastQualifyingDate: string | null
    nextReviewDate: string
}

export type RecordedAttempt = AnswerResult & {
    questionId: string
    position: number
    answeredAt: string
}

export type ActiveRound = {
    id: string
    mode: RoundMode
    numbers: string[]
    /** Position of the next question, which is also the number of answers */
    nextIndex: number
    attempts: RecordedAttempt[]
    startedAt: string
    updatedAt: string
}

export type RoundHistory = {
    id: string
    mode: RoundMode
    numbers: string[]
    failed: string[]
    assisted: string[]
    startedAt: string
    completedAt: string
    correctCount: number
    score: number
}

export type ExamProgress = {
    version: 1
    exam: string
    updatedAt: string
    questions: Record<string, QuestionProgress>
    activeRound: ActiveRound | null
    /** Finished rounds, the last one first */
    history: RoundHistory[]
}

export type ProgressStatistics = {
    total: number
    studied: number
    mastered: number
    learning: number
    pending: number
    /** Last answer wrong or with help */
    failed: number
    due: number
    /** Correct answers without help, from 0 to 1. Null without any answer of that kind */
    accuracy: number | null
}

const MASTERED_AFTER = 3
/** Days until the next review after the first, the second and the following correct answers */
const REVIEW_DAYS = [1, 3, 7]
const MAX_HISTORY = 50

const formatDay = (date: Date): string => {
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${date.getFullYear()}-${month}-${day}`
}

/** Today in the time zone of the user */
export const getToday = (): string => formatDay(new Date())

const addDays = (day: string, days: number): string => {
    const [year, month, date] = day.split('-').map(Number)

    return formatDay(new Date(year, month - 1, date + days))
}

export const createProgress = (exam: string): ExamProgress => ({
    version: 1,
    exam,
    updatedAt: new Date().toISOString(),
    questions: {},
    activeRound: null,
    history: [],
})

const getQuestion = ({ questions }: ExamProgress, number: string): QuestionProgress | undefined => {
    return Object.hasOwn(questions, number) ? questions[number] : undefined
}

export const getQuestionStatus = (question?: QuestionProgress): QuestionStatus => {
    if (!question) return 'pending'

    return question.consecutiveCorrect >= MASTERED_AFTER ? 'mastered' : 'learning'
}

/** Progress of a question after one more answer */
export const addAnswer = (
    previous: QuestionProgress | undefined,
    questionId: string,
    { isCorrect, assisted }: AnswerResult,
    now: Date,
): QuestionProgress => {
    const today = formatDay(now)
    const outcome: AttemptOutcome = assisted ? 'assisted' : isCorrect ? 'correct' : 'incorrect'
    const question: QuestionProgress = {
        questionId,
        attempts: (previous?.attempts ?? 0) + 1,
        correctAnswers: (previous?.correctAnswers ?? 0) + Number(outcome === 'correct'),
        incorrectAnswers: (previous?.incorrectAnswers ?? 0) + Number(outcome === 'incorrect'),
        assistedAnswers: (previous?.assistedAnswers ?? 0) + Number(outcome === 'assisted'),
        consecutiveCorrect: 0,
        lastOutcome: outcome,
        lastAttemptAt: now.toISOString(),
        lastQualifyingDate: null,
        nextReviewDate: today,
    }

    if (outcome !== 'correct') return question

    // Only the first correct answer of each day counts
    if (previous?.lastQualifyingDate === today) {
        const { consecutiveCorrect, lastQualifyingDate, nextReviewDate } = previous

        return { ...question, consecutiveCorrect, lastQualifyingDate, nextReviewDate }
    }

    const consecutiveCorrect = (previous?.consecutiveCorrect ?? 0) + 1
    const days = REVIEW_DAYS[Math.min(consecutiveCorrect, REVIEW_DAYS.length) - 1]

    return {
        ...question,
        consecutiveCorrect,
        lastQualifyingDate: today,
        nextReviewDate: addDays(today, days),
    }
}

/** The round as the views use it */
export const getRound = ({ id, mode, numbers, nextIndex, attempts }: ActiveRound): Round => ({
    id,
    mode,
    numbers,
    index: nextIndex,
    failed: attempts.filter(({ isCorrect }) => !isCorrect).map(({ questionId }) => questionId),
})

export const startRound = (progress: ExamProgress, { id, mode, numbers }: Round): ExamProgress => {
    const now = new Date().toISOString()

    return {
        ...progress,
        updatedAt: now,
        activeRound: { id, mode, numbers, nextIndex: 0, attempts: [], startedAt: now, updatedAt: now },
    }
}

/** Leaves the round unfinished. The answers already given still count */
export const abandonRound = (progress: ExamProgress, roundId: string): ExamProgress => {
    if (progress.activeRound?.id !== roundId) return progress

    return { ...progress, updatedAt: new Date().toISOString(), activeRound: null }
}

/**
 * Adds an answer to the question and to the round, which ends with its last question.
 * An answer that was already saved, or of another round, changes nothing.
 */
export const commitAttempt = (
    progress: ExamProgress,
    roundId: string,
    position: number,
    result: AnswerResult,
    now = new Date(),
): ExamProgress => {
    const active = progress.activeRound

    if (active?.id !== roundId || active.nextIndex !== position) return progress

    const answeredAt = now.toISOString()
    const questionId = active.numbers[position]
    const question = addAnswer(getQuestion(progress, questionId), questionId, result, now)
    const round: ActiveRound = {
        ...active,
        nextIndex: position + 1,
        attempts: [...active.attempts, { ...result, questionId, position, answeredAt }],
        updatedAt: answeredAt,
    }
    const saved: ExamProgress = {
        ...progress,
        updatedAt: answeredAt,
        questions: { ...progress.questions, [questionId]: question },
        activeRound: round,
    }

    if (round.nextIndex < round.numbers.length) return saved

    const { id, mode, numbers, failed } = getRound(round)
    const finished: RoundHistory = {
        id,
        mode,
        numbers,
        failed,
        assisted: round.attempts.filter(({ assisted }) => assisted).map(({ questionId }) => questionId),
        startedAt: round.startedAt,
        completedAt: answeredAt,
        correctCount: numbers.length - failed.length,
        score: getPoints({ numbers, failed }),
    }

    return { ...saved, activeRound: null, history: [finished, ...progress.history].slice(0, MAX_HISTORY) }
}

export const getPendingQuestions = (numbers: string[], progress: ExamProgress): string[] => {
    return numbers.filter((number) => !getQuestion(progress, number))
}

/** Questions whose last answer was wrong or needed help */
export const getFailedQuestions = (numbers: string[], progress: ExamProgress): string[] => {
    return numbers.filter((number) => (getQuestion(progress, number)?.lastOutcome ?? 'correct') !== 'correct')
}

/** Questions to review today: the oldest dates first and, on the same date, the latest mistakes */
export const getDueQuestions = (numbers: string[], progress: ExamProgress, today: string): string[] => {
    return numbers
        .flatMap((number) => getQuestion(progress, number) ?? [])
        .filter(({ nextReviewDate }) => nextReviewDate <= today)
        .sort(
            (a, b) =>
                a.nextReviewDate.localeCompare(b.nextReviewDate) ||
                Number(a.lastOutcome === 'correct') - Number(b.lastOutcome === 'correct') ||
                b.lastAttemptAt.localeCompare(a.lastAttemptAt),
        )
        .map(({ questionId }) => questionId)
}

/** Only the given questions count, so the ones that are no longer in the exam are left out */
export const getStatistics = (
    numbers: string[],
    progress: ExamProgress,
    today: string,
): ProgressStatistics => {
    const studied = numbers.flatMap((number) => getQuestion(progress, number) ?? [])
    const mastered = studied.filter((question) => getQuestionStatus(question) === 'mastered').length
    const correct = studied.reduce((sum, { correctAnswers }) => sum + correctAnswers, 0)
    const incorrect = studied.reduce((sum, { incorrectAnswers }) => sum + incorrectAnswers, 0)

    return {
        total: numbers.length,
        studied: studied.length,
        mastered,
        learning: studied.length - mastered,
        pending: numbers.length - studied.length,
        failed: getFailedQuestions(numbers, progress).length,
        due: getDueQuestions(numbers, progress, today).length,
        accuracy: correct + incorrect > 0 ? correct / (correct + incorrect) : null,
    }
}
