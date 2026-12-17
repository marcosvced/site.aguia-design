<template>
  <figure class="m-code">
    <figcaption class="m-code__bar">
      <span class="a-code__lang">{{ label ?? lang.toUpperCase() }}</span>
      <button type="button" class="a-code__copy" @click="copy">
        {{ status === 'copied' ? 'Copied' : status === 'error' ? 'Copy failed' : 'Copy' }}
        <span class="-visually-hidden">{{ label ?? lang }} code</span>
      </button>
      <span class="-visually-hidden" role="status">{{ status === 'copied' ? 'Code copied to clipboard' : '' }}</span>
    </figcaption>
    <!-- Highlighted at build time; plain text is the fallback if highlighting is unavailable. -->
    <div v-if="html" class="m-code__body" v-html="html"/>
    <div v-else class="m-code__body">
      <pre tabindex="0"><code>{{ code }}</code></pre>
    </div>
  </figure>
</template>

<script setup lang="ts">
import type {CodeLang} from '~/composables/useHighlight'

const props = defineProps<{ code: string, lang: CodeLang, label?: string }>()

const {data: html} = await useHighlight(props.code, props.lang)

const status = ref<'idle' | 'copied' | 'error'>('idle')
let timer: ReturnType<typeof setTimeout> | undefined

const copy = async () => {
  try {
    await navigator.clipboard.writeText(props.code)
    status.value = 'copied'
  } catch {
    status.value = 'error'
  }
  clearTimeout(timer)
  timer = setTimeout(() => (status.value = 'idle'), 2000)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>
