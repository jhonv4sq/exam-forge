import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { resetProgress, type StoredProgress } from '../utils/progressStorage'
import Button from './Button'
import SweetAlert from './SweetAlert'

type StorageNoticeProps = {
    exam: string
    stored: StoredProgress
}

/** Tells that the progress cannot be read or that it is not being saved */
const StorageNotice = ({ exam, stored: { problem, isUnsaved } }: StorageNoticeProps) => {
    const { t } = useTranslation('global')
    const [isAsking, setIsAsking] = useState(false)
    const [hasFailed, setHasFailed] = useState(false)

    if (!problem && !isUnsaved) return null

    const reset = () => {
        try {
            resetProgress(exam)
        } catch {
            setHasFailed(true)
        }
    }

    return (
        <div
            role="alert"
            className="mx-auto grid w-full max-w-4xl gap-3 rounded-xl border border-amber-400 bg-gray-900/85 p-4 text-amber-200 shadow-lg phone-landscape:max-w-none sm:p-6"
        >
            <p>{t(`progress.${problem ?? 'unsaved'}`)}</p>
            {(problem === 'damaged' || problem === 'unsupported') && (
                <Button
                    text={t('progress.reset')}
                    className="min-h-11 border-white/30! text-white hover:bg-white/10"
                    onClick={() => setIsAsking(true)}
                />
            )}
            {hasFailed && <p>{t('progress.reset-error')}</p>}
            {isAsking && (
                <SweetAlert
                    title={t('progress.reset-title')}
                    icon="warning"
                    confirmText={t('progress.reset')}
                    cancelText={t('progress.cancel')}
                    onConfirm={reset}
                    onClose={() => setIsAsking(false)}
                >
                    <p className="text-center">{t('progress.reset-text', { exam })}</p>
                </SweetAlert>
            )}
        </div>
    )
}

export default StorageNotice
