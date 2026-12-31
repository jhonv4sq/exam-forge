import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import QuestionText from './QuestionText'

type QuestionCardProps = {
    exam: string
    number: string
    text: string
}

/** Question of the list. Selecting it opens the view to answer it */
const QuestionCard = ({ exam, number, text }: QuestionCardProps) => {
    const { t } = useTranslation('global')
    const { search } = useLocation()

    // The browser's back button will return to this question, not to the top of the list
    const rememberPosition = () => {
        window.history.replaceState(window.history.state, '', `#question-${number}`)
    }

    return (
        <article className="question relative rounded-xl border border-transparent bg-gray-900/85 p-4 text-left shadow-lg transition-colors duration-200 hover:border-blue-400 focus-within:border-blue-400 sm:p-6">
            <h2 className="mb-3 font-bold text-blue-300">
                {/* The link covers the whole card */}
                <Link
                    to={`/evaluation/${encodeURIComponent(exam)}/${encodeURIComponent(number)}`}
                    state={{ search }}
                    onClick={rememberPosition}
                    className="outline-none after:absolute after:inset-0"
                >
                    {t('question.title', { number })}
                </Link>
            </h2>
            <QuestionText exam={exam} number={number} text={text} />
        </article>
    )
}

export default QuestionCard
