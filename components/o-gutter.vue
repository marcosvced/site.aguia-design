<template>
  <section class="o-gutter -container -mb-4 -md-mb-7">
    <header class="m-header -col-12 -mb-2">
      <h2 class="a-header__tile">Grid with gap</h2>
      <p class="a-header__description -col-12 -lg-col-9">
        The grid has no gutter by default. To space the columns, add the <code class="a-code -code-inline">-gap</code> modifier, which adds a .75rem gap between them and recalculates the column widths.
        Add it to the same element as <code class="a-code -code-inline">-display-row</code> or <code class="a-code -code-inline">-display-row-reverse</code>.
      </p>
    </header>
    <DemoBlock :code="example"/>
  </section>
</template>

<script setup lang="ts">
import example from '~/examples/grid-gap.html?raw'
</script>
