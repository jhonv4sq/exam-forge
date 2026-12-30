import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/Card'
import Question from '../components/Question'
import { loadExam, type Exam } from '../utils/loadExam'

type Loaded = {
    name: string
    exam: Exam | null
}

const Evaluation = () => {
    const { t, i18n } = useTranslation('global')
    const { exam: name = '' } = useParams()
    const language = i18n.resolvedLanguage ?? 'en'
    const [loaded, setLoaded] = useState<Loaded>()

    useEffect(() => {
        let ignore = false

        loadExam(name, language)
            .catch(() => null)
            .then((exam) => {
                if (!ignore) setLoaded({ name, exam })
            })

        return () => {
            ignore = true
        }
    }, [name, language])

    // While another language loads, the current questions stay on screen
    if (loaded?.name !== name) {
        return <p role="status">{t('evaluation.loading')}</p>
    }

    if (!loaded.exam) {
        return (
            <Card className="mx-auto max-w-xl">
                <Card.Body>
                    <p className="mb-4">{t('evaluation.not-found')}</p>
                    <Link to="/" className="font-medium text-blue-300 underline">
                        {t('evaluation.back')}
                    </Link>
                </Card.Body>
            </Card>
        )
    }

    const questions = Object.entries(loaded.exam)

    return (
        <div className="mx-auto grid max-w-4xl gap-4">
            <header className="rounded-xl bg-gray-900/85 p-4 shadow-lg sm:p-6">
                <h1 className="text-xl font-bold wrap-anywhere">{name}</h1>
                <p>{t('evaluation.count', { count: questions.length })}</p>
            </header>
            <ol className="grid gap-4">
                {questions.map(([number, { question }]) => (
                    <li key={number} className="min-w-0">
                        <Question exam={name} number={number} text={question} />
                    </li>
                ))}
            </ol>
        </div>
    )
}

export default Evaluation
