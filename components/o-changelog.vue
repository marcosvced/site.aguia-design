<template>
  <section id="changelog" class="o-changelog -container -mb-7 -md-mb-15">
    <header class="m-header -col-12 -mb-2">
      <h2 class="a-header__tile">Changelog</h2>
      <p class="a-header__description -col-12 -lg-col-9">
        Current version: <b>v{{ release.version }}</b>. Every release is tagged on
        <a class="-underline" :href="links.releases" target="_blank" rel="noopener">GitHub</a>.
      </p>
    </header>
    <ul class="m-changelog__list -m-0 -p-0">
      <li v-for="entry in changelog" :key="entry.version" class="a-list__item -display-row -wrap">
        <code class="a-code -code-inline -mr-1">v{{ entry.version }}</code>
        <time class="a-changelog__date -mr-1" :datetime="entry.date">{{ entry.date }}</time>
        <span>{{ entry.notes }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import {changelog, links, release} from '~/utils/release'
</script>
