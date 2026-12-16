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
    <div class="m-grid-wrapper -display-row">
      <div class="a-box -bordered -col-7 -xsm-col-6 -sm-col-5 -md-col-4 -ip-col-3 -lg-col-2 -xl-col-1">
        <p class="-display-none -xl-display-block">-xl-col-1</p>
        <p class="-display-none -lg-display-block -xl-display-none">-lg-col-2</p>
        <p class="-display-none -ip-display-block -lg-display-none">-ip-col-3</p>
        <p class="-display-none -md-display-block -ip-display-none">-md-col-4</p>
        <p class="-display-none -sm-display-block -md-display-none">-sm-col-5</p>
        <p class="-display-none -xsm-display-block -sm-display-none">-xsm-col-6</p>
        <p class="-display-block -xsm-display-none">-col-7</p>
      </div>
      <div class="a-box -bordered -col-5 -xsm-col-6 -sm-col-7 -md-col-8 -ip-col-9 -lg-col-10 -xl-col-11">
        <p class="-display-none -xl-display-block">-xl-col-11</p>
        <p class="-display-none -lg-display-block -xl-display-none">-lg-col-10</p>
        <p class="-display-none -ip-display-block -lg-display-none">-ip-col-9</p>
        <p class="-display-none -md-display-block -ip-display-none">-md-col-8</p>
        <p class="-display-none -sm-display-block -md-display-none">-sm-col-7</p>
        <p class="-display-none -xsm-display-block -sm-display-none">-xsm-col-6</p>
        <p class="-display-block -xsm-display-none">-col-5</p>
      </div>
    </div>
    <div class="m-grid-wrapper -display-row">
      <div class="a-box -bordered -col-12">
        <p>-col-12</p>
      </div>
    </div>
    <div class="m-text__wrapper -pt-5">
      <p class="a-gutter__text">
        Breakpoint prefixes work with any Aguia modifier class.<br/>
        In this example the prefixes change the column size and which label is displayed.
      </p>
    </div>
    <pre><code class="-markup">&lt;div class="-display-row"&gt;
    &lt;div class="-col-7 -xsm-col-6 -sm-col-5 -md-col-4 -ip-col-3 -lg-col-2 -xl-col-1"&gt;
        &lt;p class="-display-none -xl-display-block"&gt;-xl-col-1&lt;/p&gt;
        &lt;p class="-display-none -lg-display-block -xl-display-none"&gt;-lg-col-2&lt;/p&gt;
        …
    &lt;/div&gt;
    &lt;div class="-col-5 -xsm-col-6 -sm-col-7 -md-col-8 -ip-col-9 -lg-col-10 -xl-col-11"&gt;
        &lt;p class="-display-none -xl-display-block"&gt;-xl-col-11&lt;/p&gt;
        &lt;p class="-display-none -lg-display-block -xl-display-none"&gt;-lg-col-10&lt;/p&gt;
        …
    &lt;/div&gt;
&lt;/div&gt;</code></pre>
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
    <pre><code class="-markup">/* Mobile-first media queries used by Aguia */
@media (min-width: 375px)  {} /* -xsm- mobile and up        */
@media (min-width: 480px)  {} /* -sm-  phablet and up       */
@media (min-width: 640px)  {} /* -md-  tablet and up        */
@media (min-width: 1023px) {} /* -ip-  small desktop and up */
@media (min-width: 1366px) {} /* -lg-  desktop HD and up    */
@media (min-width: 1920px) {} /* -xl-  full HD and up       */</code></pre>
  </section>
</template>

<script setup lang="ts">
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
