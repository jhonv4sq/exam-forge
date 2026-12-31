import type { DragEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { Response } from '../../utils/grade'

type SortableAnswerProps = {
    /** Step key -> text */
    steps: Record<string, string>
    /** Chosen steps, in order */
    response: Response
    onChange: (response: Response) => void
    solution?: Response
}

const MOVE_BUTTON =
    'size-11 shrink-0 cursor-pointer rounded-lg hover:bg-white/10 disabled:cursor-default disabled:opacity-30'

/** Steps can be dragged or, on touch screens and keyboards, added and moved with buttons */
const SortableAnswer = ({ steps, response, onChange, solution }: SortableAnswerProps) => {
    const { t } = useTranslation('global')
    const isChecked = Boolean(solution)
    const isCorrect = solution?.join() === response.join()
    const available = Object.keys(steps).filter((key) => !response.includes(key))

    const moveTo = (key: string, index: number) => {
        if (!Object.hasOwn(steps, key)) return
        const others = response.filter((other) => other !== key)
        onChange([...others.slice(0, index), key, ...others.slice(index)])
    }

    const remove = (key: string) => onChange(response.filter((other) => other !== key))

    const startDrag = (event: DragEvent, key: string) => event.dataTransfer.setData('text/plain', key)

    const drop = (event: DragEvent, index: number) => {
        event.preventDefault()
        event.stopPropagation()
        if (!isChecked) moveTo(event.dataTransfer.getData('text/plain'), index)
    }

    return (
        <div className="grid gap-5">
            {!isChecked && <p className="text-sm text-slate-300">{t('question.sort-help')}</p>}
            {!isChecked && available.length > 0 && (
                <ul className="grid gap-2" aria-label={t('question.steps')}>
                    {available.map((key) => (
                        <li key={key}>
                            <button
                                type="button"
                                draggable
                                onClick={() => moveTo(key, response.length)}
                                onDragStart={(event) => startDrag(event, key)}
                                className="min-h-11 w-full cursor-grab rounded-lg border border-white/15 bg-slate-800 px-3 py-2 text-left wrap-anywhere transition-colors duration-200 hover:border-white/30"
                            >
                                {steps[key]}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <div
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => drop(event, response.length)}
                className="grid gap-2 rounded-lg border border-dashed border-white/30 p-3"
            >
                <h3 className="text-sm font-medium">{t(isCorrect ? 'question.correct-order' : 'question.your-order')}</h3>
                {response.length === 0 && <p className="text-slate-400">{t('question.empty-order')}</p>}
                <ol className="grid gap-2">
                    {response.map((key, index) => (
                        <li
                            key={key}
                            draggable={!isChecked}
                            onDragStart={(event) => startDrag(event, key)}
                            onDragOver={(event) => event.preventDefault()}
                            onDrop={(event) => drop(event, index)}
                            className={`flex min-h-11 items-center gap-1 rounded-lg border bg-slate-800 pl-3 ${!solution ? 'cursor-grab border-white/15' : solution[index] === key ? 'border-emerald-400' : 'border-red-400'}`}
                        >
                            <span className="min-w-0 flex-1 py-2 wrap-anywhere">
                                {index + 1}. {steps[key]}
                            </span>
                            {solution ? (
                                <span
                                    className={`shrink-0 pr-3 text-sm ${solution[index] === key ? 'text-emerald-300' : 'text-red-300'}`}
                                >
                                    {solution[index] === key
                                        ? `✓ ${t('question.correct')}`
                                        : `✗ ${t('question.incorrect')}`}
                                </span>
                            ) : (
                                <span className="flex shrink-0">
                                    <button
                                        type="button"
                                        className={MOVE_BUTTON}
                                        disabled={index === 0}
                                        aria-label={t('question.move-up', { step: steps[key] })}
                                        onClick={() => moveTo(key, index - 1)}
                                    >
                                        ↑
                                    </button>
                                    <button
                                        type="button"
                                        className={MOVE_BUTTON}
                                        disabled={index === response.length - 1}
                                        aria-label={t('question.move-down', { step: steps[key] })}
                                        onClick={() => moveTo(key, index + 1)}
                                    >
                                        ↓
                                    </button>
                                    <button
                                        type="button"
                                        className={MOVE_BUTTON}
                                        aria-label={t('question.remove', { step: steps[key] })}
                                        onClick={() => remove(key)}
                                    >
                                        ✕
                                    </button>
                                </span>
                            )}
                        </li>
                    ))}
                </ol>
            </div>
            {solution && !isCorrect && (
                <div>
                    <h3 className="mb-2 font-medium text-emerald-300">{t('question.correct-order')}</h3>
                    <ol className="grid gap-1">
                        {solution.map((key, index) => (
                            <li key={key} className="wrap-anywhere">
                                {index + 1}. {steps[key]}
                            </li>
                        ))}
                    </ol>
                </div>
            )}
        </div>
    )
}

export default SortableAnswer
