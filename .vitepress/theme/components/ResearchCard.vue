<script setup lang="ts">
import type { ContentData } from 'vitepress'
defineProps<{ entry: ContentData }>()
</script>

<template>
  <li class="publication">
    <p class="eyebrow">{{ entry.frontmatter.category || 'Conversation' }}</p>
    <h3><a :href="entry.url">{{ entry.frontmatter.title }}</a></h3>
    <p>{{ entry.frontmatter.description }}</p>
    <p class="byline">{{ entry.frontmatter.author || entry.frontmatter.guest }} · <time :datetime="entry.frontmatter.date">{{ entry.frontmatter.date }}</time></p>
  </li>
</template>
