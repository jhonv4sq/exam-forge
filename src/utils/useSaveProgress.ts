import { useState } from 'react'
import type { ExamProgress } from './progress'
import { continueWithoutSaving, StorageError, updateProgress } from './progressStorage'
import { createId } from './round'

export type SaveError = {
    /** Different each time, so that every error opens its own dialog */
    id: string
    retry: () => void
    continueUnsaved: () => void
    dismiss: () => void
}

type Change = (progress: ExamProgress) => ExamProgress

/** Saves changes of the progress. If one fails, the user decides what to do in the SaveErrorDialog */
const useSaveProgress = (exam: string) => {
    const [saveError, setSaveError] = useState<SaveError | null>(null)

    const save = (change: Change, onSaved?: () => void) => {
        try {
            updateProgress(exam, change)
        } catch (error) {
            if (!(error instanceof StorageError)) throw error

            setSaveError({
                id: createId(),
                retry: () => save(change, onSaved),
                continueUnsaved: () => {
                    setSaveError(null)
                    continueWithoutSaving(exam)
                    save(change, onSaved)
                },
                dismiss: () => setSaveError(null),
            })
            return
        }

        onSaved?.()
    }

    return { save, saveError }
}

export default useSaveProgress
