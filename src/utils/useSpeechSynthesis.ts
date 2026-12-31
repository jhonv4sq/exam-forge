import { useCallback, useEffect, useRef, useState } from 'react'
import { getSpeechText, splitSpeech } from './speechText'

export type SpeechTarget = 'question' | 'explanation'

export type SpeechFailure = {
    target: SpeechTarget
    reason: 'error' | 'no-voice'
}

export type SpeechController = {
    /** What is being read, or null */
    activeTarget: SpeechTarget | null
    /** Why the last reading failed, or null */
    failure: SpeechFailure | null
    isSupported: boolean
    /** Reads the text from the beginning, or stops it if it is being read */
    toggle: (target: SpeechTarget, text: string, language: string) => void
    stop: () => void
}

const VOICES: Record<string, string> = { es: 'es-ES', en: 'en-US' }

const isSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

const getReason = (error: string): SpeechFailure['reason'] =>
    error === 'language-unavailable' || error === 'voice-unavailable' ? 'no-voice' : 'error'

/** Reads one text at a time. It stops when the content changes and when leaving the page */
const useSpeechSynthesis = (content: string): SpeechController => {
    const [activeTarget, setActiveTarget] = useState<SpeechTarget | null>(null)
    const [failure, setFailure] = useState<SpeechFailure | null>(null)
    // Parts of the current reading. Keeping them also prevents the browser from
    // discarding them, and their events, before they end
    const reading = useRef<SpeechSynthesisUtterance[] | null>(null)

    const stop = useCallback(() => {
        if (reading.current) {
            // First, so that the events of the cancelled parts are ignored
            reading.current = null
            window.speechSynthesis.cancel()
        }

        setActiveTarget(null)
        setFailure(null)
    }, [])

    const toggle = (target: SpeechTarget, text: string, language: string) => {
        const isActive = activeTarget === target

        stop()

        if (isActive || !isSupported) return

        const parts = splitSpeech(getSpeechText(text)).map((part) => new SpeechSynthesisUtterance(part))

        if (!parts.length) return

        let isStarted = false

        const finish = (reason?: SpeechFailure['reason']) => {
            if (reading.current !== parts) return

            reading.current = null
            setActiveTarget(null)
            setFailure(reason ? { target, reason } : null)
        }

        for (const part of parts) {
            part.lang = VOICES[language] ?? language
            part.onstart = () => {
                isStarted = true
            }
            part.onerror = ({ error }) => {
                // Something else stopped the voice, such as another tab: it is not a failure
                const isCancelled = error === 'canceled' || error === 'interrupted'
                const isCurrent = reading.current === parts

                finish(isCancelled ? undefined : getReason(error))
                // The parts that are left
                if (isCurrent) window.speechSynthesis.cancel()
            }
        }

        // Without a voice for the language, some browsers end at once, in silence and without an error
        parts[parts.length - 1].onend = () => finish(isStarted ? undefined : 'no-voice')
        reading.current = parts
        setActiveTarget(target)
        // All of them now: phones only allow speaking in response to a tap
        parts.forEach((part) => window.speechSynthesis.speak(part))
    }

    useEffect(() => stop, [content, stop])

    // Reloading or closing the page does not unmount it, and the voice could go on
    useEffect(() => {
        window.addEventListener('pagehide', stop)

        return () => window.removeEventListener('pagehide', stop)
    }, [stop])

    return { activeTarget, failure, isSupported, toggle, stop }
}

export default useSpeechSynthesis
