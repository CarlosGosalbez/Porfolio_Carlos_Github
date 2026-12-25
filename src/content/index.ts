import { en } from './en'
import { es } from './es'

export const content = { es, en }
export type Language = keyof typeof content
export const languages = Object.keys(content) as Language[]
export const isLanguage = (value: unknown): value is Language => languages.includes(value as Language)
