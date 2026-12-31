import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { loadExam, type Exam } from './loadExam'

type Loaded = {
    name: string
    exam: Exam | null
}

/** Exam in the current language. Null if it does not exist */
const useExam = (name: string): { exam: Exam | null; isLoading: boolean } => {
    const { i18n } = useTranslation('global')
    const language = i18n.resolvedLanguage ?? 'en'
    const [loaded, setLoaded] = useState<Loaded>()

    useEffect(() => {
        let ignore = false

        loadExam(name, language)
            .catch(() => null)
            .then((exam) => {
                if (!ignore) setLoaded({ name, exam })
            })

        return () => {
            ignore = true
        }
    }, [name, language])

    // While another language loads, the current one stays on screen
    const isLoading = loaded?.name !== name

    return { exam: isLoading ? null : loaded.exam, isLoading }
}

export default useExam
