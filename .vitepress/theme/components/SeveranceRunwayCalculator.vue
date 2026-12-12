<script setup lang="ts">
import { computed, onMounted, reactive, ref, useId } from 'vue'

const defaults = { severance: 500_000, household: 40_000, emi: 30_000, rate: 30 }
const inputs = [
  { key: 'severance', label: 'Gross severance compensation', limit: 10_000_000, unit: '₹' },
  { key: 'household', label: 'Monthly household expenses, excluding EMIs', limit: 1_000_000, unit: '₹' },
  { key: 'emi', label: 'Monthly EMI obligations', limit: 1_000_000, unit: '₹' },
  { key: 'rate', label: 'Illustrative effective tax rate on severance', limit: 100, unit: '%' },
] as const
type InputKey = keyof typeof defaults

const id = useId()
const values = reactive({ ...defaults })
const ready = ref(false)
const reliefPercent = ref(100)
onMounted(() => { ready.value = true })

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2, minimumFractionDigits: 0 })
const months = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const total = computed(() => values.household + values.emi)
const tax = computed(() => values.severance * values.rate / 100)
const net = computed(() => values.severance - tax.value)
const taxSaved = computed(() => tax.value * reliefPercent.value / 100)
const netWithRelief = computed(() => net.value + taxSaved.value)
const householdShare = computed(() => total.value ? values.household / total.value * 100 : 0)
const runway = computed(() => total.value ? {
  withRelief: netWithRelief.value / total.value,
  taxable: net.value / total.value,
  difference: taxSaved.value / total.value,
} : null)

function setValue(key: InputKey, limit: number, event: Event, commit = false) {
  const input = event.target as HTMLInputElement
  const number = input.valueAsNumber
  if (Number.isFinite(number)) {
    const normalized = Math.min(limit, Math.max(0, Math.round(number)))
    if (commit || normalized === number) values[key] = normalized
  }
  if (commit) input.value = String(values[key])
}

function reset() {
  Object.assign(values, defaults)
  reliefPercent.value = 100
}
</script>

<template>
  <section class="runway-calculator" :aria-labelledby="`${id}-heading`" :aria-describedby="`${id}-disclaimer`">
    <header>
      <h2 :id="`${id}-heading`">Severance Runway Calculator</h2>
      <p>How much longer could your severance last with hypothetical tax relief?</p>
    </header>

    <p class="runway-assumption-note">
      {{ inr.format(values.severance) }} severance · {{ inr.format(total) }}/month in expenses and EMIs · {{ values.rate }}% illustrative tax · {{ reliefPercent }}% of that tax waived
    </p>
    <details v-if="ready" class="runway-assumptions">
      <summary>Adjust assumptions</summary>
      <fieldset class="runway-inputs" aria-label="Runway assumptions">
        <div v-for="input in inputs" :key="input.key" class="runway-input">
          <label :for="`${id}-${input.key}`">{{ input.label }} ({{ input.unit }})</label>
          <div class="runway-input-pair">
            <input type="range" :min="0" :max="input.limit" :step="1" :value="values[input.key]"
              :aria-label="`${input.label} slider`"
              :aria-valuetext="input.unit === '₹' ? inr.format(values[input.key]) : `${values[input.key]} percent`"
              @input="setValue(input.key, input.limit, $event)">
            <input :id="`${id}-${input.key}`" type="number" inputmode="numeric" :min="0" :max="input.limit"
              :step="1" :value="values[input.key]"
              @input="setValue(input.key, input.limit, $event)"
              @change="setValue(input.key, input.limit, $event, true)"
              @blur="setValue(input.key, input.limit, $event, true)">
          </div>
        </div>
        <div class="runway-input">
          <label :for="`${id}-relief-percent`">Share of illustrative severance tax waived</label>
          <div class="runway-input-pair">
            <input :id="`${id}-relief-percent`" v-model.number="reliefPercent" type="range" min="0" max="100" step="1"
              :aria-valuetext="`${reliefPercent} percent waived`">
            <span aria-hidden="true">{{ reliefPercent }}%</span>
          </div>
        </div>
        <div class="runway-obligations">
          <p><strong>{{ inr.format(total) }}</strong> total monthly obligations</p>
          <div class="runway-track" aria-hidden="true">
            <span class="runway-household" :style="{ width: `${householdShare}%` }"></span>
            <span class="runway-emi" :style="{ width: `${total ? 100 - householdShare : 0}%` }"></span>
          </div>
          <ul class="runway-legend">
            <li><span class="runway-household" aria-hidden="true"></span>Household {{ inr.format(values.household) }}</li>
            <li><span class="runway-emi" aria-hidden="true"></span>EMIs {{ inr.format(values.emi) }}</li>
          </ul>
        </div>
        <button type="button" class="button runway-reset" @click="reset">Reset to defaults</button>
      </fieldset>
    </details>
    <noscript><p>Default results are shown. Enable JavaScript to change assumptions.</p></noscript>
    <div class="runway-results" aria-live="polite" aria-atomic="true">
      <template v-if="runway">
        <dl class="runway-comparison">
          <div>
            <dt>Runway with tax</dt>
            <dd>{{ months.format(runway.taxable) }} months</dd>
          </div>
          <div>
            <dt>Runway with {{ reliefPercent === 100 ? 'a full' : `a ${reliefPercent}%` }} tax waiver</dt>
            <dd>{{ months.format(runway.withRelief) }} months</dd>
          </div>
        </dl>
        <p v-if="runway.difference > 0" class="runway-takeaway">
          People help build the nation throughout their working lives. In this example, a government tax waiver could give a household <strong>{{ months.format(runway.difference) }} extra months</strong> to cover expenses and get back on its feet.
        </p>
        <p v-else class="runway-takeaway">Under these assumptions, the two scenarios give the household the same amount of runway.</p>
      </template>
      <p v-else class="runway-takeaway">Enter monthly expenses or EMIs above zero to calculate runway.</p>
    </div>
    <p :id="`${id}-disclaimer`" class="runway-disclaimer">Hypothetical example only. Actual Indian tax depends on annual income, tax rules, exemptions and individual circumstances. The model assumes constant expenses and excludes other income, savings and assets. Inputs stay in your browser.</p>
  </section>
</template>
