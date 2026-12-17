<template>
  <div id="top">
    <a class="a-skip-link" href="#main">Skip to content</a>
    <o-header/>
    <main id="main">
      <o-hero/>
      <o-targets/>
      <div id="get-started" class="-mb-7 -md-mb-15">
        <header class="m-header -container -mb-4">
          <p class="a-header__abstract">GET STARTED</p>
        </header>
        <o-get-started/>
      </div>
      <div id="layout" class="-mb-7 -md-mb-15">
        <header class="m-header -container -mb-4">
          <p class="a-header__abstract">THE LAYOUT</p>
        </header>
        <o-no-gutter/>
      </div>
      <div id="responsive" class="-mb-7 -md-mb-15">
        <header class="m-header -container -mb-4">
          <p class="a-header__abstract">THE RESPONSIVE</p>
        </header>
        <o-breakpoints/>
      </div>
      <div id="modifiers" class="-mb-7 -md-mb-15">
        <header class="m-header -container -mb-4">
          <p class="a-header__abstract">THE MODIFIERS</p>
          <p class="a-header__description -col-12 -lg-col-9">
            Aguia comes with a set of small, single-purpose classes ready to use.
            These classes work as helpers to make responsive layouts a little easier:
            sometimes a utility class is better than writing a whole new class just to align an element.
          </p>
        </header>
        <o-wrap/>
        <o-gutter/>
        <o-gap-wrap/>
        <o-text/>
        <o-flex-modifiers/>
        <o-more-modifiers/>
      </div>
      <o-changelog/>
    </main>
    <o-footer/>
  </div>
</template>
