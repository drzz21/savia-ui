<script setup lang="ts">
import { ref } from 'vue';
import STextarea from '../../components/STextarea.vue';
import SSpace from '../../components/SSpace.vue';
import SCard from '../../components/SCard.vue';
import SCode from '../../components/SCode.vue';

const small = ref('');
const medium = ref('');
const large = ref('');

const code = `<script setup>
${'import'} { ref } from 'vue';
${'import'} { STextarea } from 'savia-ui';

const small = ref('');
const medium = ref('');
const large = ref('');
<\/script>

<template>
  <STextarea v-model="small" label="Small" size="small" />
  <STextarea v-model="medium" label="Medium" size="medium" />
  <STextarea v-model="large" label="Large" size="large" />
</template>`;
</script>

<template>
  <section class="space-y-6">
    <div>
      <h3 class="text-lg font-display font-extrabold text-mist">Sizes</h3>
      <p class="text-sm text-leaf-muted mt-1">Size changes the font and padding. Each field keeps its own value.</p>
    </div>
    <SCard>
      <SSpace direction="vertical" align="start">
        <STextarea v-model="small" label="Small" size="small" />
        <STextarea v-model="medium" label="Medium" size="medium" />
        <STextarea v-model="large" label="Large" size="large" />
      </SSpace>
    </SCard>
    <div class="pt-4 space-y-3">
      <p class="text-sm font-semibold text-rain-mint/80 uppercase tracking-wide">Usage</p>
      <SCode :code="code" />
    </div>
  </section>
</template>
