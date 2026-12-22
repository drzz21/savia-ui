<script setup lang="ts">
import { ref } from 'vue';
import STextarea from '../../components/STextarea.vue';
import SSpace from '../../components/SSpace.vue';
import SCard from '../../components/SCard.vue';
import SCode from '../../components/SCode.vue';

const shortNote = ref('');
const fullNote = ref('');

const code = `<script setup>
${'import'} { ref } from 'vue';
${'import'} { STextarea } from 'savia-ui';

const shortNote = ref('');
const fullNote = ref('');
<\/script>

<template>
  <STextarea v-model="shortNote" label="Default width" />
  <STextarea v-model="fullNote" label="Full width" full-width />
</template>`;
</script>

<template>
  <section class="space-y-6">
    <div>
      <h3 class="text-lg font-display font-extrabold text-mist">Full Width</h3>
      <p class="text-sm text-leaf-muted mt-1">Compare the default maximum width with a field that fills its container.</p>
    </div>
    <SCard>
      <SSpace direction="vertical" align="start">
        <STextarea v-model="shortNote" label="Default width" />
        <STextarea v-model="fullNote" label="Full width" full-width />
      </SSpace>
    </SCard>
    <div class="pt-4 space-y-3">
      <p class="text-sm font-semibold text-rain-mint/80 uppercase tracking-wide">Usage</p>
      <SCode :code="code" />
    </div>
  </section>
</template>
