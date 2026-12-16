<template>
  <section class="o-hero -mb-5">
    <div class="m-hero__wrapper -container">
      <div class="-display-row -gap -wrap -justify-between -align-start">
        <div class="m-hero__title -display-column -col-12 -ip-col-7">
          <h1 class="a-hero__title">
            Aguia
            <span class="a-hero__tagline">Responsive CSS grid &amp; utilities</span>
          </h1>
          <ul class="m-hero__links -display-row -wrap" aria-label="Project links">
            <li>
              <a class="a-button -btn-outline" :href="links.repo" target="_blank" rel="noopener">
                <i class="a-icon -github" aria-hidden="true"></i>Source on GitHub
              </a>
            </li>
            <li>
              <a class="a-button -btn-outline" :href="links.npm" target="_blank" rel="noopener">
                <i class="a-icon -package" aria-hidden="true"></i>Package on npm
              </a>
            </li>
          </ul>
        </div>
        <div class="m-hero__content -col-12 -md-col-7 -ip-col-5">
          <header class="m-header -col-12 -mb-2">
            <p class="a-header__abstract">INTRODUCTION</p>
            <h2 class="a-header__tile">A lightweight grid &amp; utility library</h2>
            <p class="a-header__description">
              A mobile-first, twelve-column grid plus a small set of responsive utility classes.
              It ships no component styles, so there are no defaults to fight: you keep full control of your design
              and can organise your own CSS with the ABEM methodology.
            </p>
          </header>
          <a class="a-button -btn-link" :href="links.download" download>
            Download CSS <span class="-visually-hidden">(v{{ release.version }}, minified)</span>
            <i class="a-icon -arrow-right" aria-hidden="true"></i>
          </a>
          <p>
            or
            <a class="a-code -code-inline -dark -link" :href="links.npm" target="_blank" rel="noopener">npm i {{ release.package }}</a>
            — see <a class="-underline" href="#get-started">Get started</a>.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {links, release} from '~/utils/release'
</script>
