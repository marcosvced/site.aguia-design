import type {ThemeRegistration} from 'shiki'

// Syntax theme built from the site palette. Every colour keeps at least 4.5:1 contrast on --c-medium-dark (#333646).
export const aguiaTheme: ThemeRegistration = {
    name: 'aguia',
    type: 'dark',
    colors: {
        'editor.background': '#333646',
        'editor.foreground': '#ebebec',
    },
    tokenColors: [
        {scope: ['comment', 'punctuation.definition.comment'], settings: {foreground: '#a4a6b4', fontStyle: 'italic'}},
        {scope: ['entity.name.tag', 'keyword', 'keyword.control', 'storage', 'support.function'], settings: {foreground: '#ffaf29'}},
        {scope: ['entity.other.attribute-name', 'support.type.property-name', 'meta.property-name', 'variable', 'variable.scss'], settings: {foreground: '#8fd3ff'}},
        {scope: ['string', 'string.quoted', 'meta.attribute-with-value string'], settings: {foreground: '#b5e8a8'}},
        {scope: ['constant', 'constant.numeric', 'keyword.other.unit', 'support.constant', 'meta.property-value'], settings: {foreground: '#ffcf85'}},
        {scope: ['entity.other.attribute-name.class', 'entity.other.attribute-name.id', 'entity.name.function'], settings: {foreground: '#ffcf85'}},
        {scope: ['punctuation', 'meta.brace', 'punctuation.definition.tag'], settings: {foreground: '#c4c5cc'}},
    ],
}
