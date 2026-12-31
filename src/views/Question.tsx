import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useParams } from 'react-router-dom'
import AnswerForm from '../components/AnswerForm'
import Card from '../components/Card'
import ExamNavbar from '../components/ExamNavbar'
import Layout from '../components/Layout'
import useExam from '../utils/useExam'

const Question = () => {
    const { t } = useTranslation('global')
    const { exam: name = '', number = '' } = useParams()
    const { state } = useLocation()
    const { exam, language, isLoading } = useExam(name)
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
                <AnswerForm
                    key={`${name}/${number}`}
                    exam={name}
                    number={number}
                    question={question}
                    language={language}
                />
            )}
        </Layout>
    )
}

export default Question
