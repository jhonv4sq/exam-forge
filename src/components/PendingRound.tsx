import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ActiveRound } from '../utils/progress'
import Button from './Button'
import SweetAlert from './SweetAlert'

type PendingRoundProps = {
    round: ActiveRound
    onResume: () => void
    onAbandon: () => void
}

/** Round without finishing, to go on with it or to leave it */
const PendingRound = ({ round, onResume, onAbandon }: PendingRoundProps) => {
    const { t } = useTranslation('global')
    const [isAsking, setIsAsking] = useState(false)

    return (
        <div className="grid gap-3 rounded-xl border border-blue-400 bg-gray-900/85 p-4 shadow-lg sm:p-6">
            <div>
                <h2 className="font-bold text-blue-300">{t(`round.${round.mode}-pending`)}</h2>
                <p>{t('round.answered', { answered: round.nextIndex, total: round.numbers.length })}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
                <Button
                    text={t('round.resume')}
                    className="min-h-11 bg-blue-600 text-white hover:bg-blue-500"
                    onClick={onResume}
                />
                <Button
                    text={t('round.abandon')}
                    className="min-h-11 border-white/30! text-white hover:bg-white/10"
                    onClick={() => setIsAsking(true)}
                />
            </div>
            {isAsking && (
                <SweetAlert
                    title={t('round.abandon-title')}
                    icon="warning"
                    confirmText={t('round.abandon')}
                    cancelText={t('progress.cancel')}
                    onConfirm={onAbandon}
                    onClose={() => setIsAsking(false)}
                >
                    <p className="text-center">{t('round.abandon-text')}</p>
                </SweetAlert>
            )}
        </div>
    )
}

export default PendingRound
