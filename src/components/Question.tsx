import { useTranslation } from 'react-i18next'
import { getImageUrl } from '../utils/loadExam'

type QuestionProps = {
    exam: string
    number: string
    text: string
}

// A line with nothing but an image path marks where the image goes
const IMAGE_LINE = /^[ \t]*(\S+\.(?:png|jpe?g|gif|webp|svg))[ \t]*$/gim

const Question = ({ exam, number, text }: QuestionProps) => {
    const { t } = useTranslation('global')

    // split() with a capture group: even positions are text, odd ones are image paths
    const blocks = text.split(IMAGE_LINE).map((block, index) => {
        const url = index % 2 ? getImageUrl(exam, block) : undefined

        if (url) {
            return (
                <a key={index} href={url} target="_blank" rel="noreferrer" className="block w-fit max-w-full">
                    <img
                        src={url}
                        alt={t('evaluation.image', { number })}
                        loading="lazy"
                        className="max-w-full rounded-md"
                    />
                </a>
            )
        }

        const content = block.replace(/^\n+|\s+$/g, '')

        return content && (
            <p key={index} className="whitespace-pre-wrap wrap-anywhere">
                {content}
            </p>
        )
    })

    return (
        <article className="question rounded-xl bg-gray-900/85 p-4 text-left shadow-lg sm:p-6">
            <h2 className="mb-3 font-bold text-blue-300">{t('evaluation.question', { number })}</h2>
            <div className="grid gap-4">{blocks}</div>
        </article>
    )
}

export default Question
