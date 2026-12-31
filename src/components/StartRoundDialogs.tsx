import { useTranslation } from 'react-i18next'
import type { SaveError } from '../utils/useSaveProgress'
import type { RoundConflict } from '../utils/useStartRound'
import Button from './Button'
import SaveErrorDialog from './SaveErrorDialog'
import SweetAlert from './SweetAlert'

type StartRoundDialogsProps = {
    conflict: RoundConflict | null
    saveError: SaveError | null
}

/** What useStartRound may have to ask before starting a round */
const StartRoundDialogs = ({ conflict, saveError }: StartRoundDialogsProps) => {
    const { t } = useTranslation('global')

    return (
        <>
            {conflict && (
                <SweetAlert
                    title={t('round.conflict')}
                    icon="warning"
                    confirmText={t('round.resume')}
                    cancelText={t('progress.cancel')}
                    onConfirm={conflict.resume}
                    onClose={conflict.dismiss}
                >
                    <p className="text-center">
                        {t(`round.${conflict.active.mode}-pending`)}.{' '}
                        {t('round.answered', {
                            answered: conflict.active.nextIndex,
                            total: conflict.active.numbers.length,
                        })}
                    </p>
                    <Button
                        text={t('round.replace')}
                        className="min-h-11 border-white/30! text-white hover:bg-white/10"
                        onClick={conflict.replace}
                    />
                </SweetAlert>
            )}
            <SaveErrorDialog error={saveError} />
        </>
    )
}

export default StartRoundDialogs
