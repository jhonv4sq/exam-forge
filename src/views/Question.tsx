import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useParams } from 'react-router-dom'
import AnswerArea from '../components/answers/AnswerArea'
import Button from '../components/Button'
import Card from '../components/Card'
import ExamImage from '../components/ExamImage'
import Explanation from '../components/Explanation'
import Layout from '../components/Layout'
import Navbar from '../components/Navbar'
import QuestionText from '../components/QuestionText'
import { getControl, getEmptyResponse, grade, isComplete, type Response } from '../utils/grade'
import type { Question as QuestionData } from '../utils/loadExam'
import useExam from '../utils/useExam'

type AnswerFormProps = {
    exam: string
    number: string
    question: QuestionData
}

const PANEL = 'rounded-xl bg-gray-900/85 p-4 text-left shadow-lg sm:p-6'

/** Name of each gap of the question and the text that the user has put in it */
const getGaps = (question: QuestionData, response: Response): Record<string, string> => {
    const { answers } = question.options
    const control = getControl(question)

    if (control !== 'groups' && control !== 'draggable') return {}

    return Object.fromEntries(
        Object.keys(question.answer).map((name, index) => {
            const options = control === 'groups' ? answers[name] : answers

            return [name, (options as Record<string, string>)[response[index]] ?? name]
        }),
    )
}

const AnswerForm = ({ exam, number, question }: AnswerFormProps) => {
    const { t } = useTranslation('global')
    const [response, setResponse] = useState(() => getEmptyResponse(question))
    const [isChecked, setIsChecked] = useState(false)
    const { correct, total } = grade(question, response)
    const isCorrect = correct === total

    const retry = () => {
        setResponse(getEmptyResponse(question))
        setIsChecked(false)
    }

    return (
        <div className="mx-auto grid max-w-4xl gap-4">
            <article className={PANEL}>
                <h1 className="mb-3 text-lg font-bold text-blue-300">{t('question.title', { number })}</h1>
                <QuestionText
                    exam={exam}
                    number={number}
                    text={question.question}
                    gaps={getGaps(question, response)}
                />
            </article>
            <div className={`${PANEL} grid gap-5`}>
                <h2 className="font-bold text-blue-300">{t('question.answer')}</h2>
                <AnswerArea
                    question={question}
                    response={response}
                    onChange={setResponse}
                    isChecked={isChecked}
                />
                {question.options.image && (
                    <details>
                        <summary className="cursor-pointer py-2 text-sm text-slate-300">
                            {t('question.original-image')}
                        </summary>
                        <ExamImage
                            exam={exam}
                            path={question.options.image}
                            alt={t('question.image', { number })}
                        />
                    </details>
                )}
                <Button
                    text={t(isChecked ? 'question.retry' : 'question.check')}
                    className="min-h-11 bg-blue-600 text-white hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-400"
                    disabled={!isComplete(response)}
                    onClick={isChecked ? retry : () => setIsChecked(true)}
                />
            </div>
            <div role="status">
                {isChecked && (
                    <p
                        className={`${PANEL} border text-lg font-bold ${isCorrect ? 'border-emerald-400 text-emerald-300' : 'border-red-400 text-red-300'}`}
                    >
                        {isCorrect ? `✓ ${t('question.result-correct')}` : `✗ ${t('question.result-incorrect')}`}
                        {total > 1 && ` ${t('question.score', { correct, total })}`}
                    </p>
                )}
            </div>
            {isChecked && (
                <div className={PANEL}>
                    <Explanation exam={exam} number={number} question={question} />
                </div>
            )}
        </div>
    )
}

const Question = () => {
    const { t } = useTranslation('global')
    const { exam: name = '', number = '' } = useParams()
    const { state } = useLocation()
    const { exam, isLoading } = useExam(name)
    const question = exam && Object.hasOwn(exam, number) ? exam[number] : null

    // Back to the list as it was: same filters and same question
    const evaluation = {
        pathname: `/evaluation/${encodeURIComponent(name)}`,
        search: state?.search ?? '',
        hash: `#question-${number}`,
    }

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [name, number])

    return (
        <Layout
            navbar={
                <Navbar>
                    <Link
                        to={evaluation}
                        className="ml-2 py-2 font-medium text-white text-base sm:ml-4 sm:text-lg"
                    >
                        {t('navbar.evaluation')}
                    </Link>
                </Navbar>
            }
            className={question ? 'items-start' : ''}
        >
            {isLoading && <p role="status">{t('evaluation.loading')}</p>}
            {!isLoading && !question && (
                <Card className="mx-auto max-w-xl">
                    <Card.Body>
                        <p>{t('question.not-found')}</p>
                    </Card.Body>
                </Card>
            )}
            {question && (
                <AnswerForm key={`${name}/${number}`} exam={name} number={number} question={question} />
            )}
        </Layout>
    )
}

export default Question
