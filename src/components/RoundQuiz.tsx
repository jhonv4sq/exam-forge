import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import AnswerForm from './AnswerForm'
import Card from './Card'
import ExamNavbar from './ExamNavbar'
import Layout from './Layout'
import type { Round } from '../utils/round'
import useExam from '../utils/useExam'

type RoundQuizProps = {
    /** Like a real exam: neither the solution nor the results are shown until the end */
    isExam?: boolean
}

/** Asks the questions of a round one after another and ends in its score */
const RoundQuiz = ({ isExam = false }: RoundQuizProps) => {
    const { t } = useTranslation('global')
    const { exam: name = '' } = useParams()
    const navigate = useNavigate()
    const round = useLocation().state as Round | null
    const { exam, isLoading } = useExam(name)
    const evaluation = `/evaluation/${encodeURIComponent(name)}`
    const index = round?.index ?? 0

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [index])

    // A round starts from the list of questions
    if (!round) return <Navigate to={evaluation} replace />

    const { numbers, failed } = round
    const number = numbers[index]
    const question = exam && Object.hasOwn(exam, number) ? exam[number] : null
    const isLast = index === numbers.length - 1

    const goToNext = (isCorrect: boolean) => {
        const state: Round = {
            numbers,
            index: isLast ? index : index + 1,
            failed: isCorrect ? failed : [...failed, number],
        }

        navigate(isLast ? `/score/${encodeURIComponent(name)}` : '.', { replace: true, state })
    }

    return (
        <Layout navbar={<ExamNavbar evaluation={evaluation} />} className={question ? 'items-start' : ''}>
            {isLoading && <p role="status">{t('evaluation.loading')}</p>}
            {!isLoading && !question && (
                <Card className="mx-auto max-w-xl phone-landscape:max-w-none">
                    <Card.Body>
                        <p>{t('question.not-found')}</p>
                    </Card.Body>
                </Card>
            )}
            {question && (
                <div className="grid gap-4">
                    <div className="mx-auto grid w-full max-w-4xl phone-landscape:max-w-none gap-2 rounded-xl bg-gray-900/85 px-4 py-3 shadow-lg sm:px-6">
                        <p role="status" className="text-sm">
                            {t('study.progress', { current: index + 1, total: numbers.length })}
                        </p>
                        <div className="h-1.5 rounded-full bg-white/15" aria-hidden="true">
                            <div
                                className="h-full rounded-full bg-blue-400"
                                style={{ width: `${((index + 1) * 100) / numbers.length}%` }}
                            />
                        </div>
                    </div>
                    <AnswerForm
                        key={`${index}/${number}`}
                        exam={name}
                        number={number}
                        question={question}
                        nextText={t(isLast ? 'study.finish' : 'study.next')}
                        onNext={goToNext}
                        isExam={isExam}
                    />
                </div>
            )}
        </Layout>
    )
}

export default RoundQuiz
