import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { Question } from '../utils/loadExam'
import ExamImage from './ExamImage'

type ExplanationProps = {
    exam: string
    number: string
    question: Question
}

type SectionProps = {
    title: string
    children: ReactNode
}

// Title (URL)
const REFERENCE = /^(.+) \((https?:\/\/\S+)\)$/

const Section = ({ title, children }: SectionProps) => (
    <div className="min-w-0">
        <h3 className="mb-1 font-bold text-blue-300">{title}</h3>
        <div className="whitespace-pre-wrap wrap-anywhere">{children}</div>
    </div>
)

/** Everything that reveals the solution: show it only after answering */
const Explanation = ({ exam, number, question }: ExplanationProps) => {
    const { t } = useTranslation('global')
    const { alert, explanation, incorrects_explanation, referencies, options } = question
    const references = referencies?.split('\n').filter(Boolean) ?? []

    return (
        <div className="grid gap-5">
            {alert && (
                <div className="rounded-lg border border-amber-400/60 bg-amber-400/10 p-3">
                    <Section title={t('question.alert')}>{alert}</Section>
                </div>
            )}
            {explanation && <Section title={t('question.explanation')}>{explanation}</Section>}
            {incorrects_explanation && (
                <Section title={t('question.incorrects-explanation')}>{incorrects_explanation}</Section>
            )}
            {options.answer_image && (
                <Section title={t('question.answer-image')}>
                    <ExamImage
                        exam={exam}
                        path={options.answer_image}
                        alt={t('question.answer-image-of', { number })}
                    />
                </Section>
            )}
            {references.length > 0 && (
                <Section title={t('question.references')}>
                    <ul className="grid gap-2">
                        {references.map((reference) => {
                            const [, title, url] = REFERENCE.exec(reference) ?? []

                            return (
                                <li key={reference}>
                                    {url ? (
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-blue-300 underline"
                                        >
                                            {title}
                                        </a>
                                    ) : (
                                        reference
                                    )}
                                </li>
                            )
                        })}
                    </ul>
                </Section>
            )}
        </div>
    )
}

export default Explanation
