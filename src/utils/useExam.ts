import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { loadExam, type Exam, type LoadedExam } from './loadExam'

type Loaded = {
    name: string
    result: LoadedExam | null
}

type UseExam = {
    exam: Exam | null
    /** Language of the questions on screen */
    language: string
    isLoading: boolean
}

/** Exam in the current language. Null if it does not exist */
const useExam = (name: string): UseExam => {
    const { i18n } = useTranslation('global')
    const language = i18n.resolvedLanguage ?? 'en'
    const [loaded, setLoaded] = useState<Loaded>()

    useEffect(() => {
        let ignore = false

        loadExam(name, language)
            .catch(() => null)
            .then((result) => {
                if (!ignore) setLoaded({ name, result })
            })

        return () => {
            ignore = true
        }
    }, [name, language])

    // While another language loads, the current one stays on screen
    const isLoading = loaded?.name !== name

    const result = isLoading ? null : loaded.result

    return { exam: result?.exam ?? null, language: result?.language ?? language, isLoading }
}

export default useExam
