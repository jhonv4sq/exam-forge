import { useSyncExternalStore } from 'react'
import { loadProgress, subscribe, type StoredProgress } from './progressStorage'

/** Progress of an exam, always up to date */
const useProgress = (exam: string): StoredProgress => {
    return useSyncExternalStore(subscribe, () => loadProgress(exam))
}

export default useProgress
