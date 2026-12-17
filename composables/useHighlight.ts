export type CodeLang = 'html' | 'css' | 'scss' | 'js' | 'bash'

/**
 * Highlights code with Shiki during SSR / static generation.
 * The resulting HTML travels in the page payload, so Shiki never ships to the browser.
 */
export const useHighlight = (code: string, lang: CodeLang) => {
    const key = `shiki:${lang}:${hash(code)}`
    return useAsyncData(key, async () => {
        if (!import.meta.server) return null
        const [{codeToHtml}, {aguiaTheme}] = await Promise.all([import('shiki'), import('~/utils/shiki-theme')])
        return codeToHtml(code, {lang, theme: aguiaTheme})
    })
}

// Small, stable string hash (djb2) to key the async data per snippet.
const hash = (value: string) => {
    let h = 5381
    for (let i = 0; i < value.length; i++) h = ((h << 5) + h + value.charCodeAt(i)) | 0
    return (h >>> 0).toString(36)
}
