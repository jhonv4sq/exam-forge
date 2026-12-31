import { useTranslation } from 'react-i18next'
import { getControl, getSolution, type Response } from '../../utils/grade'
import type { Question } from '../../utils/loadExam'
import Select from '../Select'
import DraggableAnswer from './DraggableAnswer'
import OptionGroup from './OptionGroup'
import SlotResult from './SlotResult'
import SortableAnswer from './SortableAnswer'

type AnswerAreaProps = {
    question: Question
    response: Response
    onChange: (response: Response) => void
    /** Once checked, the answer cannot be changed and the solution is shown */
    isChecked: boolean
}

/** Controls to answer a question, according to its type */
const AnswerArea = ({ question, response, onChange, isChecked }: AnswerAreaProps) => {
    const { t } = useTranslation('global')
    const { answers, subtype } = question.options
    const control = getControl(question)
    const solution = isChecked ? getSolution(question) : undefined
    const yesNo: Record<string, string> = { true: t('question.yes'), false: t('question.no') }

    const changeGroup = (index: number, key: string) => {
        onChange(response.map((current, position) => (position === index ? key : current)))
    }

    if (control === 'groups') {
        const groups = Object.entries(answers as Record<string, Record<string, string>>)

        return (
            <div className="grid gap-5">
                {groups.map(([name, options], index) =>
                    subtype === 'dropdown' ? (
                        <div key={name} className="grid gap-1">
                            <Select
                                label={name}
                                values={options}
                                placeholder={t('question.select')}
                                required
                                disabled={isChecked}
                                value={response[index]}
                                onChange={(event) => changeGroup(index, event.target.value)}
                            />
                            {solution && (
                                <SlotResult
                                    isCorrect={response[index] === solution[index]}
                                    solution={options[solution[index]]}
                                />
                            )}
                        </div>
                    ) : (
                        <OptionGroup
                            key={name}
                            legend={name}
                            options={options}
                            value={[response[index]]}
                            onChange={([key]) => changeGroup(index, key)}
                            solution={solution && [solution[index]]}
                        />
                    ),
                )}
            </div>
        )
    }

    // In the other controls each option is a text, or true/false
    const options = Object.fromEntries(
        Object.entries(answers).map(([key, value]) => [
            key,
            typeof value === 'boolean' ? yesNo[String(value)] : String(value),
        ]),
    )

    if (control === 'statements') {
        return (
            <div className="grid gap-5">
                {Object.entries(options).map(([key, statement], index) => (
                    <OptionGroup
                        key={key}
                        legend={statement}
                        options={yesNo}
                        value={[response[index]]}
                        onChange={([value]) => changeGroup(index, value)}
                        solution={solution && [solution[index]]}
                    />
                ))}
            </div>
        )
    }

    if (control === 'draggable') {
        return (
            <DraggableAnswer
                targets={Object.keys(question.answer)}
                values={options}
                response={response}
                onChange={onChange}
                solution={solution}
            />
        )
    }

    if (control === 'sortable') {
        return <SortableAnswer steps={options} response={response} onChange={onChange} solution={solution} />
    }

    return (
        <OptionGroup
            legend={t('question.options')}
            hideLegend
            showKeys
            multiple={control === 'multiple'}
            options={options}
            value={response}
            onChange={onChange}
            solution={solution}
        />
    )
}

export default AnswerArea
