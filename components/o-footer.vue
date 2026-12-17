<template>
  <footer class="o-footer -display-row -justify-center -align-center -text-center -pt-10 -pb-10 -md-pb-5">
    <div class="m-footer__wrapper -container -display-column -align-center -justify-center">
      <a class="-mb-3" :href="authorUrl" target="_blank" rel="noopener" aria-label="@marcosvced on LinkedIn">
        <span class="a-logo__icon-devler" aria-hidden="true"></span>
      </a>
      <p class="a-footer__title -m-0 -mb-2 -lg-mb-5">
        <b>Thanks for scrolling,</b> <span>that's all folks.</span>
      </p>
      <p class="a-footer__subtitle -m-0 -mb-1">
        <small>
          Designed and built with love and moito traballo by
          <a class="-bold" :href="authorUrl" target="_blank" rel="noopener">@marcosvced</a>,
          with the help of <b>Ke-t</b> and
          <a class="-bold" href="https://www.linkedin.com/in/nmcastellvi" target="_blank" rel="noopener">@nmcastellvi</a>.
        </small>
      </p>
      <p class="a-footer__subtitle -m-0 -mb-1">
        <small>Translated by Ángela Matos Castellvi.</small>
      </p>
      <p class="a-footer__subtitle -m-0">
        <small>
          v{{ release.version }}, released
          <time :datetime="release.date">{{ releaseDate }}</time> ·
          <a class="-underline" href="#changelog">Changelog</a> ·
          Code licensed <a class="-underline" :href="links.license" target="_blank" rel="noopener">MIT</a>
        </small>
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import {links, release} from '~/utils/release'

const authorUrl = 'https://www.linkedin.com/in/marcosvced/'
const releaseDate = new Date(release.date).toLocaleDateString('en-GB', {month: 'long', year: 'numeric', timeZone: 'UTC'})
</script>
