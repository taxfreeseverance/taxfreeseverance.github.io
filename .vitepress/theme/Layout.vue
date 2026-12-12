<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Content, useData, useRoute } from 'vitepress'
import { discussions, footerLinks, navigation, publicPath } from '../site'
import Giscus from './components/Giscus.vue'
import YouTube from './components/YouTube.vue'

const { page, frontmatter: fm, isDark } = useData()
const brandArtwork = '/tax-free-severance-logo.png'
const route = useRoute()
const ready = ref(false)
onMounted(() => { ready.value = true })
const path = computed(() => publicPath(route.path))
const home = computed(() => path.value === '/')
const research = computed(() => fm.value.kind === 'research' && fm.value.status === 'published')
const conversation = computed(() => fm.value.kind === 'conversation' && fm.value.status === 'published')
const comments = computed(() => !page.value.isNotFound && fm.value.comments === true &&
  (path.value === '/support/' || research.value))
function active(link: string) {
  if (link === '/resources/' && /^\/(research|conversations)\//.test(path.value)) return true
  return link === path.value || (link !== '/' && path.value.startsWith(link))
}
function dateLabel(date: string) {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))
}
</script>

<template>
  <a class="skip" href="#main-content">Skip to content</a>
  <header class="site-header">
    <div class="wrap masthead">
      <a class="wordmark" href="/">
        <svg class="brand-emblem" viewBox="180 214 306 330" aria-hidden="true" focusable="false">
          <image :href="brandArtwork" width="1344" height="756" />
        </svg>
        <span>Tax-Free Severance</span>
      </a>
      <nav aria-label="Primary">
        <a v-for="[label, link] in navigation" :key="link" :href="link"
          :aria-current="link === path && !page.isNotFound ? 'page' : undefined"
          :class="{ current: active(link) && !page.isNotFound, 'nav-cta': link === '/support/' }">{{ label }}</a>
      </nav>
      <button v-if="ready" class="appearance" type="button" aria-label="Dark mode" :aria-pressed="isDark"
        @click="isDark = !isDark">
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M20.3 15.2A8.6 8.6 0 0 1 8.8 3.7a8.7 8.7 0 1 0 11.5 11.5Z"/>
        </svg>
      </button>
    </div>
  </header>
  <main id="main-content" tabindex="-1">
    <div v-if="page.isNotFound" class="prose page">
      <p class="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page may have moved or the address may be incomplete.</p>
      <p><a href="/">Return to the homepage</a></p>
    </div>
    <Content v-else-if="home" class="home-content" />
    <article v-else class="prose page">
      <header class="page-heading">
        <p v-if="fm.eyebrow || fm.category" class="eyebrow">{{ fm.eyebrow || fm.category }}</p>
        <h1>{{ page.title }}</h1>
        <p v-if="fm.lead" class="lead">{{ fm.lead }}</p>
        <dl v-if="research || conversation" class="metadata">
          <div v-if="research"><dt>Author</dt><dd>{{ fm.author }}<template v-if="fm.authorCredentials"> · {{ fm.authorCredentials }}</template></dd></div>
          <div v-if="fm.reviewer"><dt>Reviewer</dt><dd>{{ fm.reviewer }}</dd></div>
          <div v-if="conversation"><dt>Guest</dt><dd>{{ fm.guest }}<template v-if="fm.guestCredentials"> · {{ fm.guestCredentials }}</template></dd></div>
          <div v-if="fm.jurisdiction"><dt>Jurisdiction</dt><dd>{{ fm.jurisdiction }}</dd></div>
          <div v-if="fm.date"><dt>Published</dt><dd><time :datetime="fm.date">{{ dateLabel(fm.date) }}</time></dd></div>
          <div v-if="fm.lastReviewed"><dt>Last reviewed</dt><dd><time :datetime="fm.lastReviewed">{{ dateLabel(fm.lastReviewed) }}</time></dd></div>
        </dl>
      </header>
      <YouTube v-if="conversation && /^[\w-]{11}$/.test(fm.videoId ?? '')" :key="path" :video-id="fm.videoId" :title="page.title" />
      <section v-if="conversation && fm.topics?.length">
        <h2>Key topics</h2>
        <ul><li v-for="topic in fm.topics" :key="topic">{{ topic }}</li></ul>
      </section>
      <Content class="markdown" />
      <section v-if="research && fm.references?.length">
        <h2 id="references">References</h2>
        <ol><li v-for="ref in fm.references" :key="ref.url"><a :href="ref.url">{{ ref.title }}</a></li></ol>
      </section>
      <section v-if="conversation && fm.relatedResearch?.length">
        <h2>Related research</h2>
        <ul><li v-for="item in fm.relatedResearch" :key="item.url"><a :href="item.url">{{ item.title }}</a></li></ul>
      </section>
      <aside v-if="research" class="notice">
        This article provides general tax and legal information for public discussion. For advice about your circumstances, consult a qualified professional.
        <a href="/corrections/">Report a correction</a>.
      </aside>
      <section v-if="comments" class="comments" aria-labelledby="discussion-heading">
        <h2 id="discussion-heading">Discussion</h2>
        <Giscus :key="path" :path="path" />
        <p><a :href="discussions">Open the community on GitHub Discussions</a></p>
      </section>
    </article>
  </main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <a class="footer-brand" href="/" aria-label="Tax-Free Severance home. Protecting Nation Builders.">
          <svg viewBox="174 200 994 352" aria-hidden="true" focusable="false">
            <image :href="brandArtwork" width="1344" height="756" />
          </svg>
        </a>
        <p>Independent public-interest initiative<br>Founded in December 2026</p>
      </div>
      <nav aria-label="Footer">
        <a v-for="[label, link] in footerLinks" :key="link" :href="link">{{ label }}</a>
        <a href="/research.xml" target="_self" download>Research RSS</a>
      </nav>
    </div>
  </footer>
</template>
