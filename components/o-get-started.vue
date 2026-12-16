<template>
  <section class="o-get-started -container -mb-4 -md-mb-7">
    <header class="m-header -col-12 -mb-2">
      <h2 class="a-header__tile">Install and import</h2>
      <p class="a-header__description -col-12 -lg-col-9">
        Aguia is a single stylesheet. Install it from
        <a class="-underline" :href="links.npm" target="_blank" rel="noopener">npm</a>,
        link it from a CDN or <a class="-underline" :href="links.download" download>download the CSS</a>.
      </p>
    </header>

    <CodeTabs id="install" label="Installation options" :tabs="tabs"/>

    <h3 class="a-get-started__title">Then use the classes in your markup</h3>
    <CodeBlock :code="usage" lang="html"/>
  </section>
</template>

<script setup lang="ts">
import type {CodeTab} from '~/components/CodeTabs.vue'
import usage from '~/examples/usage.html?raw'
import {links, release} from '~/utils/release'

const tabs: CodeTab[] = [
  {
    title: 'npm',
    description: 'Install the compiled CSS and import it once, globally.',
    blocks: [
      {code: `npm i ${release.package}`, lang: 'bash', label: 'Terminal'},
      {code: `/* In your main CSS file */\n@import "${release.package}/aguia.min.css";`, lang: 'css'},
      {code: `// Or from JS (Vite, Nuxt, webpack…)\nimport '${release.package}/aguia.min.css'`, lang: 'js', label: 'JS'},
    ],
  },
  {
    title: 'CDN',
    description: 'No build step: add the stylesheet to the <head> of your page.',
    blocks: [
      {code: `<link rel="stylesheet" href="${links.cdn}">`, lang: 'html'},
    ],
  },
  {
    title: 'SCSS',
    description: 'Install the SCSS sources to change the gutter, the number of columns or the container width.',
    blocks: [
      {code: `npm i ${release.scssPackage}`, lang: 'bash', label: 'Terminal'},
      {
        code: `$layout-grid-gutter: 1rem;   // default .75rem
$layout-grid-count: 12;
$layout-grid-max-width: lg;  // breakpoint name used as the container max width

@import "${release.scssPackage}/scss/main";`,
        lang: 'scss',
      },
    ],
  },
]
</script>
