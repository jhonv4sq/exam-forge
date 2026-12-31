import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { createRound, shuffle, type Round } from '../utils/round'
import OptionGroup from './answers/OptionGroup'
import Input from './Input'
import SweetAlert from './SweetAlert'

type RoundDialogProps = {
    /** Questions to choose from */
    numbers: string[]
    onStart: (round: Round) => void
    onClose: () => void
}

const DEFAULT_COUNT = 10

/** Asks the order and the number of questions of a study round */
const RoundDialog = ({ numbers, onStart, onClose }: RoundDialogProps) => {
    const { t } = useTranslation('global')
    const total = numbers.length
    const [order, setOrder] = useState('random')
    const [count, setCount] = useState(String(Math.min(DEFAULT_COUNT, total)))

    const validate = () => {
        const isValid = Number.isInteger(Number(count)) && Number(count) >= 1 && Number(count) <= total

        return isValid ? undefined : t('study.invalid-count', { total })
    }

    const start = () => {
        const sorted = order === 'random' ? shuffle(numbers) : numbers
        onStart(createRound(sorted.slice(0, Number(count))))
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
            <OptionGroup
                legend={t('study.order')}
                className="sm:grid-cols-2"
                options={{ random: t('study.random'), sorted: t('study.sorted') }}
                value={[order]}
                onChange={([value]) => setOrder(value)}
            />
            <Input
                type="number"
                inputMode="numeric"
                min={1}
                max={total}
                label={t('study.how-many', { total })}
                value={count}
                onChange={(event) => setCount(event.target.value)}
            />
        </SweetAlert>
    )
}

export default RoundDialog
