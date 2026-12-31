import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Response } from '../../utils/grade'
import SlotResult from './SlotResult'

type DraggableAnswerProps = {
    targets: string[]
    /** Value key -> text */
    values: Record<string, string>
    response: Response
    onChange: (response: Response) => void
    solution?: Response
}

/** Values can be dragged or, on touch screens and keyboards, chosen and then placed */
const DraggableAnswer = ({ targets, values, response, onChange, solution }: DraggableAnswerProps) => {
    const { t } = useTranslation('global')
    const [chosen, setChosen] = useState('')
    const isChecked = Boolean(solution)

    const place = (index: number, key: string) => {
        if (key && !Object.hasOwn(values, key)) return
        onChange(response.map((current, position) => (position === index ? key : current)))
        setChosen('')
    }

    return (
        <div className="grid gap-5">
            {!isChecked && <p className="text-sm text-slate-300">{t('question.drag-help')}</p>}
            <ul className="flex flex-wrap gap-2" aria-label={t('question.values')}>
                {Object.entries(values).map(([key, text]) => (
                    <li key={key} className="min-w-0">
                        <button
                            type="button"
                            draggable={!isChecked}
                            disabled={isChecked}
                            aria-pressed={chosen === key}
                            onClick={() => setChosen(chosen === key ? '' : key)}
                            onDragStart={(event) => event.dataTransfer.setData('text/plain', key)}
                            className={`min-h-11 rounded-lg border px-3 py-2 text-left wrap-anywhere transition-colors duration-200 enabled:cursor-grab disabled:opacity-60 ${chosen === key ? 'border-blue-400 bg-blue-400/25' : 'border-white/15 bg-slate-800 enabled:hover:border-white/30'}`}
                        >
                            {text}
                        </button>
                    </li>
                ))}
            </ul>
            <ul className="grid gap-3">
                {targets.map((target, index) => {
                    const key = response[index]

                    return (
                        <li key={target} className="grid gap-1">
                            <span className="ml-2 text-sm font-medium wrap-anywhere">{target}</span>
                            <button
                                type="button"
                                disabled={isChecked}
                                aria-label={`${target}: ${key ? values[key] : t('question.empty-target')}`}
                                // With nothing chosen, selecting a filled target empties it
                                onClick={() => place(index, chosen)}
                                onDragOver={(event) => event.preventDefault()}
                                onDrop={(event) => {
                                    event.preventDefault()
                                    if (!isChecked) place(index, event.dataTransfer.getData('text/plain'))
                                }}
                                className={`min-h-11 rounded-lg border px-3 py-2 text-left wrap-anywhere transition-colors duration-200 ${key ? 'border-white/30 bg-slate-800' : 'border-dashed border-white/30 text-slate-400'} ${chosen ? 'border-blue-400' : ''} enabled:cursor-pointer enabled:hover:border-blue-400`}
                            >
                                {key ? values[key] : t('question.empty-target')}
                            </button>
                            {solution && (
                                <SlotResult isCorrect={key === solution[index]} solution={values[solution[index]]} />
                            )}
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default DraggableAnswer
