<template>
  <section class="o-wrap -container -mb-4 -md-mb-7">
    <header class="m-header -col-12 -mb-2">
      <h2 class="a-header__tile">Responsive with wrap rows</h2>
      <p class="a-header__description -col-12 -lg-col-9">
        The <code class="a-code -code-inline">-wrap</code> modifier moves columns to a new line once the row runs out of its twelve columns.
        Resize the browser to see the effect.
      </p>
    </header>
    <DemoBlock :code="example"/>
  </section>
</template>

<script setup lang="ts">
import example from '~/examples/wrap.html?raw'
</script>
