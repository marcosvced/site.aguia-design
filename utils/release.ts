// Single source of truth for the release shown across the docs.
// Update these values (and public/downloads/) when a new version of Aguia is published.
export const release = {
    version: '1.5.0',
    date: '2020-08-25',
    package: '@devler/aguia-css',
    scssPackage: '@devler/aguia-scss',
}

const repo = 'https://github.com/marcosvced/aguia-design'

export const links = {
    repo,
    license: `${repo}/blob/master/LICENSE`,
    releases: `${repo}/tags`,
    npm: `https://www.npmjs.com/package/${release.package}`,
    npmScss: `https://www.npmjs.com/package/${release.scssPackage}`,
    cdn: `https://cdn.jsdelivr.net/npm/${release.package}@${release.version}/aguia.min.css`,
    download: `/downloads/aguia-${release.version}.min.css`,
}

export const changelog = [
    {version: '1.5.0', date: '2020-08-25', notes: 'Column widths exposed as CSS custom properties.'},
    {version: '1.4.0', date: '2020-08-11', notes: 'New -gap modifier for gutters between columns.'},
    {version: '1.3.x', date: '2020-07-07', notes: 'Container size fix and minified build.'},
    {version: '1.3.0', date: '2020-07-01', notes: 'Overridable SCSS variables.'},
    {version: '1.0.0', date: '2020-07-01', notes: 'First public release.'},
]
