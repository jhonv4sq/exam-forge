import { useId } from 'react'
import { useTranslation } from 'react-i18next'

type OptionGroupProps = {
    legend: string
    hideLegend?: boolean
    /** Option key -> text */
    options: Record<string, string>
    /** Chosen keys */
    value: string[]
    onChange: (value: string[]) => void
    multiple?: boolean
    showKeys?: boolean
    /** Correct keys: only once the question has been checked */
    solution?: string[]
    className?: string
}

const OptionGroup = ({
    legend,
    hideLegend = false,
    options,
    value,
    onChange,
    multiple = false,
    showKeys = false,
    solution,
    className = '',
}: OptionGroupProps) => {
    const { t } = useTranslation('global')
    const name = useId()

    const toggle = (key: string) => {
        if (!multiple) onChange([key])
        else onChange(value.includes(key) ? value.filter((other) => other !== key) : [...value, key])
    }

    return (
        <fieldset disabled={Boolean(solution)} className={`grid min-w-0 gap-2 ${className}`}>
            <legend className={hideLegend ? 'sr-only' : 'mb-2 font-medium wrap-anywhere'}>{legend}</legend>
            {Object.entries(options).map(([key, text]) => {
                const isChosen = value.includes(key)
                const isCorrect = solution?.includes(key)
                const color = !solution
                    ? 'border-white/15 hover:border-white/30 has-checked:border-blue-400 has-checked:bg-blue-400/15 has-focus-visible:border-blue-400 cursor-pointer'
                    : isCorrect
                      ? 'border-emerald-400 bg-emerald-400/10'
                      : isChosen
                        ? 'border-red-400 bg-red-400/10'
                        : 'border-white/15 opacity-70'

                return (
                    <label
                        key={key}
                        className={`flex min-h-11 items-start gap-3 rounded-lg border px-3 py-2.5 transition-colors duration-200 ${color}`}
                    >
                        <input
                            type={multiple ? 'checkbox' : 'radio'}
                            name={name}
                            checked={isChosen}
                            onChange={() => toggle(key)}
                            className="mt-1 size-4 shrink-0 accent-blue-400"
                        />
                        <span className="min-w-0 flex-1 whitespace-pre-wrap wrap-anywhere">
                            {showKeys && <b>{key}. </b>}
                            {text}
                        </span>
                        {solution && isCorrect && (
                            <span className="shrink-0 text-sm text-emerald-300">✓ {t('question.correct')}</span>
                        )}
                        {solution && isChosen && !isCorrect && (
                            <span className="shrink-0 text-sm text-red-300">✗ {t('question.incorrect')}</span>
                        )}
                    </label>
                )
            })}
        </fieldset>
    )
}

export default OptionGroup
