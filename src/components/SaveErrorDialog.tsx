import { useTranslation } from 'react-i18next'
import type { SaveError } from '../utils/useSaveProgress'
import Button from './Button'
import SweetAlert from './SweetAlert'

type SaveErrorDialogProps = {
    error: SaveError | null
}

/** Tells that the progress could not be saved. Going on without saving is always the user's choice */
const SaveErrorDialog = ({ error }: SaveErrorDialogProps) => {
    const { t } = useTranslation('global')

    if (!error) return null

    return (
        <SweetAlert
            key={error.id}
            title={t('progress.save-error')}
            icon="error"
            confirmText={t('progress.retry')}
            cancelText={t('progress.cancel')}
            onConfirm={error.retry}
            onClose={error.dismiss}
        >
            <p className="text-center">{t('progress.save-error-text')}</p>
            <Button
                text={t('progress.continue-unsaved')}
                className="min-h-11 border-white/30! text-white hover:bg-white/10"
                onClick={error.continueUnsaved}
            />
        </SweetAlert>
    )
}

export default SaveErrorDialog
