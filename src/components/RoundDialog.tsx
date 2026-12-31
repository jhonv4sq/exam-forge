import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { createRound, getBatches, shuffle, type Round } from '../utils/round'
import OptionGroup from './answers/OptionGroup'
import Input from './Input'
import Select from './Select'
import SweetAlert from './SweetAlert'
import Toggle from './Toggle'

type RoundDialogProps = {
    /** Questions to choose from */
    numbers: string[]
    onStart: (round: Round) => void
    onClose: () => void
}

const DEFAULT_COUNT = 10

/** Asks which questions a study round has, a batch or a number of them, and their order */
const RoundDialog = ({ numbers, onStart, onClose }: RoundDialogProps) => {
    const { t } = useTranslation('global')
    const total = numbers.length
    const batches = getBatches(numbers)
    const [batch, setBatch] = useState('0')
    const [isCountEnabled, setIsCountEnabled] = useState(false)
    const [count, setCount] = useState(String(Math.min(DEFAULT_COUNT, total)))
    const [order, setOrder] = useState('random')

    const batchNames = Object.fromEntries(
        batches.map((questions, index) => [
            index,
            t('study.batch-name', { first: questions[0], last: questions.at(-1), count: questions.length }),
        ]),
    )

    const validate = () => {
        const isValid = Number.isInteger(Number(count)) && Number(count) >= 1 && Number(count) <= total

        return isValid || !isCountEnabled ? undefined : t('study.invalid-count', { total })
    }

    const start = () => {
        // The order applies to the questions of the batch or, without one, to the whole exam
        const questions = isCountEnabled ? numbers : batches[Number(batch)]
        const sorted = order === 'random' ? shuffle(questions) : questions

        onStart(createRound(isCountEnabled ? sorted.slice(0, Number(count)) : sorted))
    }

    return (
        <SweetAlert
            title={t('study.setup-title')}
            confirmText={t('study.start')}
            cancelText={t('study.cancel')}
            validate={validate}
            onConfirm={start}
            onClose={onClose}
        >
            <div className="grid gap-5 sm:grid-cols-2">
                <Select
                    label={t('study.batch')}
                    values={batchNames}
                    value={batch}
                    disabled={isCountEnabled}
                    onChange={(event) => setBatch(event.target.value)}
                />
                <div className="flex items-end gap-3">
                    <div className="min-w-0 flex-1">
                        <Input
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={total}
                            label={t('study.how-many', { total })}
                            value={count}
                            disabled={!isCountEnabled}
                            onChange={(event) => setCount(event.target.value)}
                        />
                    </div>
                    <Toggle
                        label={t('study.enable-count')}
                        checked={isCountEnabled}
                        onChange={(event) => setIsCountEnabled(event.target.checked)}
                    />
                </div>
            </div>
            <OptionGroup
                legend={t('study.order')}
                className="sm:grid-cols-2"
                options={{ random: t('study.random'), sorted: t('study.sorted') }}
                value={[order]}
                onChange={([value]) => setOrder(value)}
            />
        </SweetAlert>
    )
}

export default RoundDialog
