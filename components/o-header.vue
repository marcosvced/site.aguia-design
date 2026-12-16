<script setup lang="ts">
const sections = [
  {id: 'layout', label: 'Layout', icon: '-layers'},
  {id: 'responsive', label: 'Responsive', icon: '-grid'},
  {id: 'modifiers', label: 'Modifiers', icon: '-tool'},
]

const activeId = ref<string | null>(null)
const isDark = ref(false)

const update = () => {
  const middle = self.innerHeight / 2
  activeId.value = sections.find(({id}) => {
    const element = document.getElementById(id)
    if (!element) return false
    const {top, bottom} = element.getBoundingClientRect()
    const marginBottom = parseFloat(self.getComputedStyle(element).marginBottom) || 0
    return top <= middle && bottom + marginBottom >= middle
  })?.id ?? null

  const hero = document.querySelector('.o-hero')
  const header = document.querySelector<HTMLElement>('.o-header')
  isDark.value = !!hero && !!header && hero.getBoundingClientRect().bottom <= header.offsetHeight
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      ?.setAttribute('content', isDark.value ? '#252734' : '#333646')
}

onMounted(() => {
  update()
  self.addEventListener('scroll', update, {passive: true})
})
onBeforeUnmount(() => self.removeEventListener('scroll', update))
</script>

<template>
  <header class="o-header -md-position-sticky" :class="{'-background-dark': isDark}">
    <div class="m-header__wrapper -container -display-row -justify-between">
      <a class="a-logo__icon" href="#top" aria-label="Aguia, back to top"></a>
      <nav aria-label="Documentation sections">
        <ul class="m-nav -position-fixed -md-position-static">
          <li v-for="section in sections" :key="section.id">
            <a class="a-nav__item" :class="{'-item-active': activeId === section.id}" :href="`#${section.id}`"
               :aria-current="activeId === section.id ? 'location' : undefined">
              <i class="a-icon" :class="section.icon" aria-hidden="true"></i><span>{{ section.label }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
