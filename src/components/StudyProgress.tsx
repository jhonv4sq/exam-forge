import { useTranslation } from 'react-i18next'
import {
    getDueQuestions,
    getFailedQuestions,
    getPendingQuestions,
    getStatistics,
    getToday,
    type ExamProgress,
} from '../utils/progress'
import { createRound, getBatches, type Round } from '../utils/round'
import Button from './Button'

type StudyProgressProps = {
    /** Questions of the exam */
    numbers: string[]
    progress: ExamProgress
    onStart: (round: Round) => void
}

/** Summary of what has been studied, with shortcuts to study what is left */
const StudyProgress = ({ numbers, progress, onStart }: StudyProgressProps) => {
    const { t, i18n } = useTranslation('global')
    const today = getToday()
    const { total, studied, mastered, learning, pending, failed, due, accuracy } = getStatistics(
        numbers,
        progress,
        today,
    )
    const formatPercent = (value: number) => value.toLocaleString(i18n.resolvedLanguage, { style: 'percent' })

    const states = [
        { name: 'mastered', count: mastered, color: 'text-emerald-300' },
        { name: 'learning', count: learning, color: 'text-blue-300' },
        { name: 'pending', count: pending, color: 'text-slate-300' },
    ]
    const shortcuts = [
        { name: 'study-pending', questions: getPendingQuestions(numbers, progress) },
        { name: 'review-due', questions: getDueQuestions(numbers, progress, today) },
        { name: 'review-failed', questions: getFailedQuestions(numbers, progress) },
    ].map(({ name, questions }) => ({ name, questions: getBatches(questions)[0] ?? [] }))

    return (
        <div className="grid gap-4 rounded-xl bg-gray-900/85 p-4 shadow-lg sm:p-6">
            <h2 className="font-bold text-blue-300">{t('progress.title')}</h2>
            <div className="grid gap-2">
                <p>{t('progress.studied', { studied, total, percent: formatPercent(studied / total) })}</p>
                <div className="flex h-1.5 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
                    <div className="bg-emerald-400" style={{ width: `${(mastered * 100) / total}%` }} />
                    <div className="bg-blue-400" style={{ width: `${(learning * 100) / total}%` }} />
                </div>
            </div>
            <dl className="grid grid-cols-3 gap-2">
                {states.map(({ name, count, color }) => (
                    <div key={name} className="flex min-w-0 flex-col-reverse">
                        <dt className="text-xs sm:text-sm">{t(`progress.${name}`)}</dt>
                        <dd className={`text-2xl font-bold ${color}`}>{count}</dd>
                    </div>
                ))}
            </dl>
            <p className="text-sm text-slate-300">
                {t('progress.due', { count: due })} · {t('progress.failed', { count: failed })} ·{' '}
                {t('progress.accuracy', { percent: accuracy === null ? '—' : formatPercent(accuracy) })}
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
                {shortcuts.map(({ name, questions }) => (
                    <Button
                        key={name}
                        text={`${t(`progress.${name}`)} (${questions.length})`}
                        className="min-h-11 px-3! bg-blue-600 text-white hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-400"
                        disabled={questions.length === 0}
                        onClick={() => onStart(createRound(questions))}
                    />
                ))}
            </div>
        </div>
    )
}

export default StudyProgress
