import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { Question } from '../utils/loadExam'
import type { SpeechController } from '../utils/useSpeechSynthesis'
import ExamImage from './ExamImage'
import SpeechButton from './SpeechButton'

type ExplanationProps = {
    exam: string
    number: string
    question: Question
    /** Language of the question */
    language: string
    speech: SpeechController
}

type SectionProps = {
    title: string
    /** Next to the title */
    action?: ReactNode
    children: ReactNode
}

// Title (URL)
const REFERENCE = /^(.+) \((https?:\/\/\S+)\)$/

const Section = ({ title, action, children }: SectionProps) => (
    <div className="min-w-0">
        <div className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-2 ${action ? 'mb-3' : 'mb-1'}`}>
            <h3 className="font-bold text-blue-300">{title}</h3>
            {action}
        </div>
        <div className="whitespace-pre-wrap wrap-anywhere">{children}</div>
    </div>
)

/** Everything that reveals the solution: show it only after answering */
const Explanation = ({ exam, number, question, language, speech }: ExplanationProps) => {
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
            {explanation && (
                <Section
                    title={t('question.explanation')}
                    action={
                        <SpeechButton
                            speech={speech}
                            target="explanation"
                            text={explanation}
                            language={language}
                        />
                    }
                >
                    {explanation}
                </Section>
            )}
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
