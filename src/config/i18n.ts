import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import global_en from '../locale/en/global.json'
import global_es from '../locale/es/global.json'

// Keep <html lang> in sync for screen readers and browser translation
i18next.on('languageChanged', () => {
    document.documentElement.lang = i18next.resolvedLanguage ?? 'en'
})

i18next.use(initReactI18next).init({
    interpolation: { escapeValue: false },
    lng: navigator.language || 'en',
    fallbackLng: 'en',
    resources: {
        es: {
            global: global_es,
        },
        en: {
            global: global_en,
        },
    },
})

export default i18next
