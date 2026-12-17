<template>
  <section class="o-breakpoints -container -mb-5">
    <header class="m-header -col-12 -mb-2">
      <h2 class="a-header__tile">Grid breakpoints</h2>
      <p class="a-header__description -col-12 -lg-col-9">
        Aguia uses mobile-first media queries to scale the layout.<br/> Like other frameworks, it has one prefix per breakpoint, and that prefix can be added to any modifier class.
      </p>
      <p class="a-header__description -col-12 -lg-col-9">
        Go ahead, resize the browser.
      </p>
    </header>
    <DemoBlock :code="example"/>
    <div class="m-text__wrapper -pt-3">
      <p class="a-breakpoints__text">
        Breakpoints are mobile-first: a prefixed class applies from its minimum width upwards,
        until a larger prefix overrides it.
      </p>
    </div>
    <div class="m-table__wrapper -mb-2">
      <table class="a-table">
        <thead>
        <tr>
          <th scope="col">Screen</th>
          <th scope="col">Prefix</th>
          <th scope="col">Range</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="bp in breakpoints" :key="bp.name">
          <th scope="row">{{ bp.name }}</th>
          <td>
            <code v-if="bp.prefix" class="a-code -code-inline">{{ bp.prefix }}</code>
            <span v-else>No prefix</span>
          </td>
          <td>{{ bp.range }}</td>
        </tr>
        </tbody>
      </table>
    </div>
    <CodeBlock :code="mediaQueries" lang="css"/>
  </section>
</template>

<script setup lang="ts">
import example from '~/examples/breakpoints.html?raw'

const mediaQueries = `/* Mobile-first media queries used by Aguia */
@media (min-width: 375px)  {} /* -xsm- mobile and up        */
@media (min-width: 480px)  {} /* -sm-  phablet and up       */
@media (min-width: 640px)  {} /* -md-  tablet and up        */
@media (min-width: 1023px) {} /* -ip-  small desktop and up */
@media (min-width: 1366px) {} /* -lg-  desktop HD and up    */
@media (min-width: 1920px) {} /* -xl-  full HD and up       */`

// Ranges mirror the min-width media queries compiled into aguia.min.css, with no gaps between them.
const breakpoints = [
  {name: 'Small mobile', prefix: '', range: '0 – 374px'},
  {name: 'Mobile', prefix: '-xsm-', range: '375px – 479px'},
  {name: 'Phablet', prefix: '-sm-', range: '480px – 639px'},
  {name: 'Tablet', prefix: '-md-', range: '640px – 1022px'},
  {name: 'Small desktop', prefix: '-ip-', range: '1023px – 1365px'},
  {name: 'Desktop HD', prefix: '-lg-', range: '1366px – 1919px'},
  {name: 'Full HD and up', prefix: '-xl-', range: '1920px and wider'},
]
</script>
