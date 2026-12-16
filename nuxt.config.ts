// https://nuxt.com/docs/api/configuration/nuxt-config
const title = 'Aguia — a lightweight responsive CSS grid & utility library'
const description = 'Aguia is a mobile-first, 12-column CSS grid with responsive utility classes. One stylesheet, no JavaScript, no dependencies.'
const url = 'https://aguia-design.netlify.app/'

export default defineNuxtConfig({
    app: {
        head: {
            htmlAttrs: {lang: 'en'},
            title,
            meta: [
                {name: 'description', content: description},
                {name: 'theme-color', content: '#333646'},
                {property: 'og:type', content: 'website'},
                {property: 'og:title', content: title},
                {property: 'og:description', content: description},
                {property: 'og:url', content: url},
                {name: 'twitter:card', content: 'summary'},
            ],
            link: [
                {rel: 'canonical', href: url},
                {rel: 'icon', href: '/favicon.ico'},
                {
                    rel: 'stylesheet',
                    href: 'https://cdnjs.cloudflare.com/ajax/libs/modern-normalize/2.0.0/modern-normalize.min.css'
                },
                {
                    rel: 'stylesheet',
                    href: 'https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap'
                },
                {
                    rel: 'stylesheet',
                    href: 'https://fonts.googleapis.com/css2?family=Roboto+Mono&display=swap'
                },
            ]
        }
    },
    devtools: {enabled: true},
    css: [
        // The site is styled with the published package, so the demos always run on the real release.
        '@devler/aguia-css/aguia.min.css',
        'assets/css/index.css'
    ]
})
