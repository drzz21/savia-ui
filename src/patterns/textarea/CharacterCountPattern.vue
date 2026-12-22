<script setup lang="ts">
import { ref } from 'vue';
import STextarea from '../../components/STextarea.vue';
import SSpace from '../../components/SSpace.vue';
import SCard from '../../components/SCard.vue';
import SCode from '../../components/SCode.vue';

const description = ref('');

const code = `<script setup>
${'import'} { ref } from 'vue';
${'import'} { STextarea } from 'savia-ui';

const description = ref('');
<\/script>

<template>
  <STextarea v-model="description" label="Description" :maxlength="50" show-count />
</template>`;
</script>

<template>
  <section class="space-y-6">
    <div>
      <h3 class="text-lg font-display font-extrabold text-mist">Character Count</h3>
      <p class="text-sm text-leaf-muted mt-1">Pair show-count with maxlength. The counter changes color at the limit.</p>
    </div>
    <SCard>
      <SSpace direction="vertical" align="start">
        <STextarea v-model="description" label="Description" :maxlength="50" show-count />
      </SSpace>
    </SCard>
    <div class="pt-4 space-y-3">
      <p class="text-sm font-semibold text-rain-mint/80 uppercase tracking-wide">Usage</p>
      <SCode :code="code" />
    </div>
  </section>
</template>
