import { createI18n } from 'vue-i18n'
import enData from '@/locales/en.json'
import arData from '@/locales/ar.json'
import deData from '@/locales/de.json'
import frData from '@/locales/fr.json'
const messages = {
    en: enData,
    ar: arData,
    de: deData,
    fr: frData,
}

const i18n = createI18n({
    legacy: false,
    locale: 'ar', // set locale
    fallbackLocale: 'en', // set fallback locale
    messages, // set locale messages

    // If you need to specify other options, you can set other options
    // .....
})
export default i18n