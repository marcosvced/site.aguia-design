// Classes that only exist to style the documentation site (ABEM blocks and site modifiers).
// They are removed from snippets so readers copy just the Aguia classes.
const DOC_ONLY_CLASS = /^(?:(?!o-container$)[aom]-[\w-]+|-bordered|-radius|-flex-box)$/

export const toSnippet = (demoHtml: string) =>
    demoHtml
        .replace(/\sclass="([^"]*)"/g, (_, classes: string) => {
            const kept = classes.split(/\s+/).filter(c => c && !DOC_ONLY_CLASS.test(c))
            return kept.length ? ` class="${kept.join(' ')}"` : ''
        })
        .trim()
