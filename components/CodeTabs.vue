<template>
  <div class="m-code-tabs">
    <div class="m-code-tabs__list" role="tablist" :aria-label="label">
      <button v-for="(tab, i) in tabs" :id="`${uid}-tab-${i}`" :key="tab.title" ref="tabRefs" type="button"
              role="tab" class="a-code-tabs__tab" :class="{'-tab-active': i === active}"
              :aria-selected="i === active" :aria-controls="`${uid}-panel-${i}`" :tabindex="i === active ? 0 : -1"
              @click="active = i" @keydown="onKeydown">
        {{ tab.title }}
      </button>
    </div>
    <div v-for="(tab, i) in tabs" v-show="i === active" :id="`${uid}-panel-${i}`" :key="tab.title" role="tabpanel"
         :aria-labelledby="`${uid}-tab-${i}`">
      <p v-if="tab.description" class="a-code-tabs__description">{{ tab.description }}</p>
      <CodeBlock v-for="block in tab.blocks" :key="block.code" :code="block.code" :lang="block.lang"
                 :label="block.label"/>
    </div>
  </div>
</template>

<script setup lang="ts">
import type {CodeLang} from '~/composables/useHighlight'

export interface CodeTab {
  title: string
  description?: string
  blocks: { code: string, lang: CodeLang, label?: string }[]
}

const props = defineProps<{ tabs: CodeTab[], label: string, id: string }>()

const uid = props.id
const active = ref(0)
const tabRefs = ref<HTMLButtonElement[]>([])

// Arrow keys, Home and End move between tabs, following the WAI-ARIA tabs pattern.
const onKeydown = (event: KeyboardEvent) => {
  const last = props.tabs.length - 1
  const next = {ArrowRight: active.value === last ? 0 : active.value + 1, ArrowLeft: active.value === 0 ? last : active.value - 1, Home: 0, End: last}[event.key]
  if (next === undefined) return
  event.preventDefault()
  active.value = next
  tabRefs.value[next]?.focus()
}
</script>
