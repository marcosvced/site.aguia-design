<template>
  <section class="o-no-gutter -container -mb-4 -md-mb-7">
    <header class="m-header -col-12 -mb-2">
      <h2 class="a-header__tile">Grid layout</h2>
      <p class="a-header__description -col-12 -lg-col-9">
        The default grid is a twelve column fluid grid.<br>
        Wrap your content in an <code class="a-code -code-inline">o-container</code> or <code class="a-code -code-inline">-container</code> class: it sets a max width of 1366px and shrinks with the browser or device at smaller sizes.
        Change the max width with the <code class="a-code -code-inline">--container-size</code> CSS custom property and every column resizes accordingly.
      </p>
      <p class="a-header__description -col-12 -lg-col-9">
        The <code class="a-code -code-inline">-col-</code> modifier does not need a <code class="a-code -code-inline">-display-row</code> parent,
        but adding <code class="a-code -code-inline">-display-row</code> to the parent lays the columns out as a flexbox row.
      </p>
    </header>
    <DemoBlock :code="example"/>
  </section>
</template>

<script setup lang="ts">
import example from '~/examples/grid-layout.html?raw'
</script>
