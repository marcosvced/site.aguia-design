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

    <div class="-display-row -gap -wrap">
      <div class="m-get-started__step -col-12 -ip-col-6">
        <h3 class="a-get-started__title">1. Install</h3>
        <pre><code class="-markup">npm i {{ release.package }}</code></pre>
      </div>
      <div class="m-get-started__step -col-12 -ip-col-6">
        <h3 class="a-get-started__title">2. Import it once, globally</h3>
        <pre><code class="-markup">/* In your main CSS file */
@import "{{ release.package }}/aguia.min.css";

// Or from JS (Vite, Nuxt, webpack…)
import '{{ release.package }}/aguia.min.css'</code></pre>
      </div>
      <div class="m-get-started__step -col-12 -ip-col-6">
        <h3 class="a-get-started__title">No build step? Use the CDN</h3>
        <pre><code class="-markup">&lt;link rel="stylesheet"
      href="{{ links.cdn }}"&gt;</code></pre>
      </div>
      <div class="m-get-started__step -col-12 -ip-col-6">
        <h3 class="a-get-started__title">Customise with SCSS</h3>
        <pre><code class="-markup">// npm i {{ release.scssPackage }}
$layout-grid-gutter: 1rem;   // default .75rem
$layout-grid-count: 12;
$layout-grid-max-width: lg;  // breakpoint name

@import "{{ release.scssPackage }}/scss/main";</code></pre>
      </div>
    </div>

    <div class="m-text__wrapper -pt-3">
      <p>Then use the classes in your markup:</p>
    </div>
    <pre><code class="-markup">&lt;main class="-container"&gt;
  &lt;div class="-display-row -gap -wrap"&gt;
    &lt;article class="-col-12 -md-col-6 -lg-col-4"&gt;…&lt;/article&gt;
    &lt;article class="-col-12 -md-col-6 -lg-col-4"&gt;…&lt;/article&gt;
    &lt;article class="-col-12 -lg-col-4"&gt;…&lt;/article&gt;
  &lt;/div&gt;
&lt;/main&gt;</code></pre>
  </section>
</template>

<script setup lang="ts">
import {links, release} from '~/utils/release'
</script>
