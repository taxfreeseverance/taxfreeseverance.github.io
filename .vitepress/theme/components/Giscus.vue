<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const props = defineProps<{ path: string }>()
const host = ref<HTMLElement>()
const failed = ref(false)

onMounted(() => {
  if (!host.value) return
  // Giscus reads window.location for pathname mapping. Normalize index.html aliases.
  if (location.pathname !== props.path) {
    history.replaceState(history.state, '', props.path + location.search + location.hash)
  }
  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  Object.assign(script.dataset, {
    repo: 'taxfreeseverance/community',
    repoId: 'R_kgDOWOmxlw',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWOmxl84DNKDH',
    mapping: 'pathname',
    strict: '1',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'top',
    theme: 'preferred_color_scheme',
    lang: 'en',
    loading: 'lazy',
  })
  script.crossOrigin = 'anonymous'
  script.async = true
  script.addEventListener('error', () => { failed.value = true }, { once: true })
  host.value.append(script)
})

onBeforeUnmount(() => host.value?.replaceChildren())
</script>

<template>
  <div ref="host" class="giscus"></div>
  <p v-if="failed">The embedded discussion could not load. You can still join on GitHub.</p>
  <noscript>Enable JavaScript to use the embedded discussion or follow the GitHub link below.</noscript>
</template>
