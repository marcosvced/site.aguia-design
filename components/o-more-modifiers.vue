<template>
  <section class="o-more-modifiers -container">
    <header class="m-header -col-12 -mb-2">
      <h2 class="a-header__tile">More modifiers</h2>
      <p class="a-header__description -col-12 -lg-col-9">
        Every modifier below also accepts a breakpoint prefix, for example
        <code class="a-code -code-inline">-md-position-sticky</code> or <code class="a-code -code-inline">-lg-mb-4</code>.
      </p>
    </header>

    <h3 class="a-more-modifiers__title">Offset and order</h3>
    <div class="m-text__wrapper">
      <p>
        <code class="a-code -code-inline">-col-offset-n</code> pushes a column <i>n</i> columns to the right (1 to 12).
        Inside a <code class="a-code -code-inline">-gap</code> row the offset includes the gutters.
        <code class="a-code -code-inline">-col-order-n</code> sets <code>order: n</code> (1 to 12) on flex items.
      </p>
    </div>
    <div class="m-grid-wrapper -display-row">
      <div class="a-box -radius -col-6 -col-offset-3"><p>-col-6 -col-offset-3</p></div>
    </div>
    <div class="m-grid-wrapper -display-row -gap -mb-2">
      <div class="a-box -radius -col-4 -col-order-3"><p>1st</p></div>
      <div class="a-box -radius -col-4 -col-order-2"><p>2nd</p></div>
      <div class="a-box -radius -col-4 -col-order-1"><p>3rd</p></div>
    </div>
    <pre class="-mb-4"><code class="-markup">&lt;div class="-display-row"&gt;
    &lt;div class="-col-6 -col-offset-3"&gt;…&lt;/div&gt;
&lt;/div&gt;
&lt;div class="-display-row -gap"&gt;
    &lt;div class="-col-4 -col-order-3"&gt;1st&lt;/div&gt;
    &lt;div class="-col-4 -col-order-2"&gt;2nd&lt;/div&gt;
    &lt;div class="-col-4 -col-order-1"&gt;3rd&lt;/div&gt;
&lt;/div&gt;</code></pre>

    <h3 class="a-more-modifiers__title">Spacing</h3>
    <div class="m-text__wrapper">
      <p>
        Margin and padding use a step of <b>.75rem</b> (the grid gutter): the class sets <i>n</i>&nbsp;×&nbsp;.75rem,
        where <i>n</i> goes from 0 to 24 (0 to 18rem). For example <code class="a-code -code-inline">-p-2</code> is
        1.5rem and <code class="a-code -code-inline">-mb-4</code> is 3rem.
      </p>
    </div>
    <div class="m-grid-wrapper -display-row -gap -align-start -mb-2">
      <p v-for="n in [0, 1, 2, 4]" :key="n" class="a-box -radius -col-3" :class="`-pt-${n}`">
        -pt-{{ n }}
      </p>
    </div>
    <div class="m-table__wrapper -mb-4">
      <table class="a-table">
        <thead>
        <tr>
          <th scope="col">Property</th>
          <th scope="col">All sides</th>
          <th scope="col">Top</th>
          <th scope="col">Bottom</th>
          <th scope="col">Left</th>
          <th scope="col">Right</th>
        </tr>
        </thead>
        <tbody>
        <tr>
          <th scope="row">margin</th>
          <td><code>-m-n</code></td>
          <td><code>-mt-n</code></td>
          <td><code>-mb-n</code></td>
          <td><code>-ml-n</code></td>
          <td><code>-mr-n</code></td>
        </tr>
        <tr>
          <th scope="row">padding</th>
          <td><code>-p-n</code></td>
          <td><code>-pt-n</code></td>
          <td><code>-pb-n</code></td>
          <td><code>-pl-n</code></td>
          <td><code>-pr-n</code></td>
        </tr>
        </tbody>
      </table>
    </div>

    <h3 class="a-more-modifiers__title">Display, width and position</h3>
    <div class="m-table__wrapper -mb-4">
      <table class="a-table">
        <thead>
        <tr>
          <th scope="col">Class</th>
          <th scope="col">CSS</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="[name, css] in utilities" :key="name">
          <td><code>{{ name }}</code></td>
          <td><code>{{ css }}</code></td>
        </tr>
        </tbody>
      </table>
    </div>

    <h3 class="a-more-modifiers__title">Float <span class="a-badge">legacy</span></h3>
    <div class="m-text__wrapper">
      <p>
        Kept for backwards compatibility. For new layouts use <code class="a-code -code-inline">-display-row</code>
        with the <code class="a-code -code-inline">-justify-*</code> modifiers instead.
      </p>
    </div>
    <div class="m-table__wrapper">
      <table class="a-table">
        <thead>
        <tr>
          <th scope="col">Class</th>
          <th scope="col">CSS</th>
        </tr>
        </thead>
        <tbody>
        <tr>
          <td><code>-pull</code></td>
          <td><code>float: left</code></td>
        </tr>
        <tr>
          <td><code>-push</code></td>
          <td><code>float: right</code></td>
        </tr>
        <tr>
          <td><code>-clear</code></td>
          <td><code>clearfix on ::after</code></td>
        </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
const utilities: [string, string][] = [
  ['-display-block', 'display: block'],
  ['-display-inline-block', 'display: inline-block'],
  ['-display-none', 'display: none'],
  ['-fit-content', 'width: fit-content'],
  ['-position-static', 'position: static'],
  ['-position-relative', 'position: relative'],
  ['-position-absolute', 'position: absolute'],
  ['-position-fixed', 'position: fixed'],
  ['-position-sticky', 'position: sticky'],
]
</script>
