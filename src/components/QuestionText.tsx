import { useTranslation } from 'react-i18next'
import ExamImage from './ExamImage'

type QuestionTextProps = {
    exam: string
    number: string
    text: string
    /** Text to show in each gap, such as [Box 1], by the name of the gap */
    gaps?: Record<string, string>
}

// A line with nothing but an image path marks where the image goes
const IMAGE_LINE = /^[ \t]*(\S+\.(?:png|jpe?g|gif|webp|svg))[ \t]*$/gim
const GAP = /(\[[^\]\n]+\])/

const QuestionText = ({ exam, number, text, gaps = {} }: QuestionTextProps) => {
    const { t } = useTranslation('global')

    const fillGaps = (content: string) =>
        content.split(GAP).map((part, index) => {
            const name = part.slice(1, -1)

            return index % 2 && Object.hasOwn(gaps, name) ? (
                <mark key={index} className="rounded bg-blue-400/25 px-1.5 text-blue-200">
                    {gaps[name]}
                </mark>
            ) : (
                part
            )
        })

    // split() with a capture group: even positions are text, odd ones are image paths
    const blocks = text.split(IMAGE_LINE).map((block, index) => {
        if (index % 2) {
            return <ExamImage key={index} exam={exam} path={block} alt={t('question.image', { number })} />
        }

        const content = block.replace(/^\n+|\s+$/g, '')

        return content && (
            <p key={index} className="whitespace-pre-wrap wrap-anywhere">
                {fillGaps(content)}
            </p>
        )
    })

    return <div className="grid gap-4">{blocks}</div>
}

export default QuestionText
