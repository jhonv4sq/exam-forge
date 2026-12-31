import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { abandonRound, startRound, type ActiveRound } from './progress'
import { loadProgress } from './progressStorage'
import type { Round } from './round'
import useSaveProgress from './useSaveProgress'

export type RoundConflict = {
    active: ActiveRound
    /** Opens the unfinished round */
    resume: () => void
    /** Leaves the unfinished round and starts the new one */
    replace: () => void
    dismiss: () => void
}

/** Starts, resumes and abandons the rounds of an exam. Its dialogs are in StartRoundDialogs */
const useStartRound = (exam: string) => {
    const navigate = useNavigate()
    const { save, saveError } = useSaveProgress(exam)
    const [conflict, setConflict] = useState<RoundConflict | null>(null)

    const open = ({ id, mode }: Pick<Round, 'id' | 'mode'>) => {
        navigate(`/${mode}/${encodeURIComponent(exam)}`, { state: { id } })
    }

    const begin = (round: Round) => save((progress) => startRound(progress, round), () => open(round))

    const start = (round: Round) => {
        const active = loadProgress(exam).progress.activeRound

        if (!active) return begin(round)

        // An unfinished round is never replaced without asking
        setConflict({
            active,
            resume: () => open(active),
            replace: () => {
                setConflict(null)
                begin(round)
            },
            dismiss: () => setConflict(null),
        })
    }

    const abandon = (roundId: string, onAbandoned?: () => void) => {
        save((progress) => abandonRound(progress, roundId), onAbandoned)
    }

    return { start, resume: open, abandon, conflict, saveError }
}

export default useStartRound
