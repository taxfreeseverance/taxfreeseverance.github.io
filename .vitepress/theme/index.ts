import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import PublicationList from './components/PublicationList.vue'
import SeveranceRunwayCalculator from './components/SeveranceRunwayCalculator.vue'
import './style.css'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('PublicationList', PublicationList)
    app.component('SeveranceRunwayCalculator', SeveranceRunwayCalculator)
  },
} satisfies Theme
