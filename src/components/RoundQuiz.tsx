import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { abandonRound, commitAttempt, getRound, type AnswerResult } from '../utils/progress'
import useExam from '../utils/useExam'
import useProgress from '../utils/useProgress'
import useSaveProgress from '../utils/useSaveProgress'
import AnswerForm from './AnswerForm'
import Button from './Button'
import Card from './Card'
import ExamNavbar from './ExamNavbar'
import Layout from './Layout'
import SaveErrorDialog from './SaveErrorDialog'
import StorageNotice from './StorageNotice'

type RoundQuizProps = {
    /** Like a real exam: neither the solution nor the results are shown until the end */
    isExam?: boolean
}

/** Asks the questions of the active round one after another and ends in its score */
const RoundQuiz = ({ isExam = false }: RoundQuizProps) => {
    const { t } = useTranslation('global')
    const { exam: name = '' } = useParams()
    const navigate = useNavigate()
    const { state } = useLocation()
    const { exam, language, isLoading } = useExam(name)
    const stored = useProgress(name)
    const { save, saveError } = useSaveProgress(name)
    const { activeRound, history } = stored.progress
    // Without an id in the address, as in a new tab, it is the round that was active when opening
    const [initialId] = useState(activeRound?.id)
    const id: string | undefined = state?.id ?? initialId
    const mode = isExam ? 'exam' : 'study'
    // The saved round decides the question: the history of the browser may be older.
    // An exam is never opened as a study round, which would show its solutions
    const round = activeRound?.id === id && activeRound?.mode === mode ? getRound(activeRound) : null
    const evaluation = `/evaluation/${encodeURIComponent(name)}`
    const index = round?.index

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [index])

    if (!round) {
        const isFinished = history.some((finished) => finished.id === id)

        // The round has just ended or, otherwise, it was abandoned or replaced
        return isFinished ? (
            <Navigate to={`/score/${encodeURIComponent(name)}`} replace state={{ id }} />
        ) : (
            <Navigate to={evaluation} replace />
        )
    }

    const { numbers } = round
    const number = numbers[round.index]
    const question = exam && Object.hasOwn(exam, number) ? exam[number] : null
    // The exam may have changed since the round started
    const isBroken = exam !== null && numbers.slice(round.index).some((key) => !Object.hasOwn(exam, key))
    const isLast = round.index === numbers.length - 1

    const goToNext = (result: AnswerResult) => {
        save((progress) => commitAttempt(progress, round.id, round.index, result))
    }

    const abandon = () => {
        save(
            (progress) => abandonRound(progress, round.id),
            () => navigate(evaluation, { replace: true }),
        )
    }

    return (
        <Layout
            navbar={<ExamNavbar evaluation={evaluation} />}
            className={question && !isBroken ? 'items-start' : ''}
        >
            {isLoading && <p role="status">{t('evaluation.loading')}</p>}
            {!isLoading && (!question || isBroken) && (
                <Card className="mx-auto max-w-xl phone-landscape:max-w-none">
                    <Card.Body className="grid gap-4">
                        <p>{t(isBroken ? 'round.broken' : 'evaluation.not-found')}</p>
                        <Link to={evaluation} className="font-medium text-blue-300 underline">
                            {t('round.back')}
                        </Link>
                        {isBroken && (
                            <Button
                                text={t('round.abandon')}
                                className="min-h-11 border-white/30! text-white hover:bg-white/10"
                                onClick={abandon}
                            />
                        )}
                    </Card.Body>
                </Card>
            )}
            {question && !isBroken && (
                <div className="grid gap-4">
                    <StorageNotice exam={name} stored={stored} />
                    <div className="mx-auto grid w-full max-w-4xl phone-landscape:max-w-none gap-2 rounded-xl bg-gray-900/85 px-4 py-3 shadow-lg sm:px-6">
                        <p role="status" className="text-sm">
                            {t('study.progress', { current: round.index + 1, total: numbers.length })}
                        </p>
                        <div className="h-1.5 rounded-full bg-white/15" aria-hidden="true">
                            <div
                                className="h-full rounded-full bg-blue-400"
                                style={{ width: `${((round.index + 1) * 100) / numbers.length}%` }}
                            />
                        </div>
                    </div>
                    <AnswerForm
                        key={`${round.id}/${round.index}`}
                        exam={name}
                        number={number}
                        question={question}
                        language={language}
                        nextText={t(isLast ? 'study.finish' : 'study.next')}
                        onNext={goToNext}
                        isExam={isExam}
                    />
                </div>
            )}
            <SaveErrorDialog error={saveError} />
        </Layout>
    )
}

export default RoundQuiz
