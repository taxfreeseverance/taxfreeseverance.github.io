<script setup lang="ts">
import { computed } from 'vue'
import { data } from '../publications.data'
import { publishedEntries } from '../../site'
import ResearchCard from './ResearchCard.vue'

const props = defineProps<{ kind?: 'research' | 'conversation'; publishedOnly?: boolean }>()
const research = publishedEntries(data, 'research')
const conversations = publishedEntries(data, 'conversation')
const entries = computed(() => props.kind === 'research' ? research : props.kind === 'conversation'
  ? conversations : [...research, ...conversations].sort((a, b) =>
    String(b.frontmatter.date).localeCompare(String(a.frontmatter.date))).slice(0, 4))
</script>

<template>
  <div v-if="entries.length || !publishedOnly">
    <div :class="{ wrap: publishedOnly }">
      <slot name="heading" />
      <ul v-if="entries.length" class="publication-list">
        <ResearchCard v-for="entry in entries" :key="entry.url" :entry="entry" />
      </ul>
      <p v-else class="empty-state">
        {{ kind === 'research' ? 'Research is forthcoming.' : kind === 'conversation'
          ? 'Expert conversations are forthcoming.' : 'Research and expert conversations are forthcoming.' }}
      </p>
      <slot name="footer" />
    </div>
  </div>
</template>
