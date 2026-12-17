<template>
  <section class="o-flex-modifiers -container -mb-4 -md-mb-7">
    <header class="m-header -col-12 -mb-2">
      <h2 class="a-header__tile">Flex box behaviors</h2>
      <p class="a-header__description -col-12 -lg-col-9">
        Manage layout direction and alignment with responsive flexbox utilities. They apply to elements that also have a <code class="a-code -code-inline">-display-row</code> or <code class="a-code -code-inline">-display-column</code> class.
      </p>
    </header>

    <h3 class="a-more-modifiers__title">Align items</h3>
    <div class="m-text__wrapper">
      <p>
        Align flex items on the cross axis (the y-axis by default, the x-axis with <code class="a-code -code-inline">-display-column</code>).
        Choose from <code class="a-code -code-inline">-align-start</code>, <code class="a-code -code-inline">-align-center</code>,
        <code class="a-code -code-inline">-align-end</code> or <code class="a-code -code-inline">-align-stretch</code> (the browser default).
      </p>
    </div>
    <DemoBlock :code="align"/>

    <h3 class="a-more-modifiers__title">Justify content</h3>
    <div class="m-text__wrapper">
      <p>
        Align flex items on the main axis (the x-axis by default, the y-axis with <code class="a-code -code-inline">-display-column</code>).
      </p>
    </div>
    <DemoBlock :code="justify"/>
    <DemoBlock :code="distribute"/>

    <div class="m-text__wrapper">
      <p class="a-flex-modifiers__text">Direction and wrapping:</p>
      <ul class="m-flex-modifiers__list -list-code">
        <li class="a-list__item">-display-row</li>
        <li class="a-list__item">-display-row-reverse</li>
        <li class="a-list__item">-display-column</li>
        <li class="a-list__item">-display-column-reverse</li>
        <li class="a-list__item">-wrap</li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import align from '~/examples/flex-align.html?raw'
import justify from '~/examples/flex-justify.html?raw'
import distribute from '~/examples/flex-distribute.html?raw'
</script>
