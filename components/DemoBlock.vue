<template>
  <div class="m-demo">
    <!-- The live demo and the snippet come from the same HTML, so the docs cannot drift from what runs. -->
    <div class="m-demo__preview" v-html="code"/>
    <CodeBlock :code="snippet" lang="html"/>
  </div>
</template>

<script setup lang="ts">
import {toSnippet} from '~/utils/snippet'

const props = defineProps<{ code: string }>()
const snippet = computed(() => toSnippet(props.code))
</script>
