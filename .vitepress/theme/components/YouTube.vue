<script setup lang="ts">
import { nextTick, ref } from 'vue'

defineProps<{ videoId: string; title: string }>()
const playing = ref(false)
const frame = ref<HTMLIFrameElement>()

async function play() {
  playing.value = true
  await nextTick()
  frame.value?.focus()
}
</script>

<template>
  <div class="video">
    <iframe v-if="playing" ref="frame" :src="`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`"
      :title="title" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
    <div v-else class="video-prompt">
      <button class="button primary" type="button" @click="play">Load video</button>
      <p>Loading this video connects to YouTube.</p>
    </div>
  </div>
  <p><a :href="`https://www.youtube.com/watch?v=${videoId}`">Watch on YouTube</a></p>
</template>
