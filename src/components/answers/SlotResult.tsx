import { useTranslation } from 'react-i18next'

type SlotResultProps = {
    isCorrect: boolean
    /** Text of the correct answer */
    solution: string
}

/** Result of one of the parts of an answer */
const SlotResult = ({ isCorrect, solution }: SlotResultProps) => {
    const { t } = useTranslation('global')

    return isCorrect ? (
        <p className="ml-2 text-sm text-emerald-300">✓ {t('question.correct')}</p>
    ) : (
        <p className="ml-2 text-sm text-red-300 wrap-anywhere">
            ✗ {t('question.solution')} <b className="text-emerald-300">{solution}</b>
        </p>
    )
}

export default SlotResult
