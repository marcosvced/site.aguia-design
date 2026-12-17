<template>
  <section class="o-gap-wrap -container -mb-4 -md-mb-7">
    <header class="m-header -col-12 -mb-2">
      <h2 class="a-header__tile"><code>-gap</code> and <code>-wrap</code> modifiers</h2>
      <p class="a-header__description -col-12 -lg-col-9">
        Combine both on the same row to get gutters that also work when the columns wrap.
        Aguia uses the CSS <code class="a-code -code-inline">gap</code> property, so there are no negative margins to compensate.
      </p>
    </header>
    <DemoBlock :code="example"/>
  </section>
</template>

<script setup lang="ts">
import example from '~/examples/gap-wrap.html?raw'
</script>
