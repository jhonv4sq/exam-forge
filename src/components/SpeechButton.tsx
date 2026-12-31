import { useTranslation } from 'react-i18next'
import { getSpeechText } from '../utils/speechText'
import type { SpeechController, SpeechTarget } from '../utils/useSpeechSynthesis'
import Button from './Button'

type SpeechButtonProps = {
    speech: SpeechController
    target: SpeechTarget
    text: string
    /** Language of the text, which may not be the one of the app */
    language: string
}

/** Reads a text aloud or stops it. Place it next to a title, in a container that wraps */
const SpeechButton = ({ speech, target, text, language }: SpeechButtonProps) => {
    const { t } = useTranslation('global')
    const { activeTarget, failure, isSupported, toggle } = speech
    const isActive = activeTarget === target
    const label = t(isActive ? 'speech.stop' : `speech.listen-${target}`)

    const problem = !isSupported ? 'unavailable' : failure?.target === target ? failure.reason : null

    if (!getSpeechText(text)) return null

    return (
        <>
            {/* The negative margin keeps the height of the title */}
            <Button
                className="-my-2 flex min-h-11 min-w-11 items-center justify-center gap-2 border-white/30! px-3! py-0! text-sm text-white hover:bg-white/10 disabled:opacity-50"
                aria-label={label}
                title={isSupported ? label : t('speech.unavailable')}
                disabled={!isSupported}
                onClick={() => toggle(target, text, language)}
            >
                <svg
                    viewBox="0 0 24 24"
                    className="size-5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    {isActive ? (
                        <rect x="6" y="6" width="12" height="12" rx="1" fill="currentColor" />
                    ) : (
                        <path d="M11 5 6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" />
                    )}
                </svg>
                <span className="hidden sm:inline">{label}</span>
            </Button>
            {problem && (
                <p role="status" className="basis-full text-sm font-normal text-amber-300">
                    {t(`speech.${problem}`)}
                </p>
            )}
        </>
    )
}

export default SpeechButton
