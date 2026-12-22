<script setup lang="ts">
import { ref } from 'vue';
import STextarea from '../../components/STextarea.vue';
import SSpace from '../../components/SSpace.vue';
import SCard from '../../components/SCard.vue';
import SCode from '../../components/SCode.vue';

const summary = ref('');
const notes = ref('');

const code = `<script setup>
${'import'} { ref } from 'vue';
${'import'} { STextarea } from 'savia-ui';

const summary = ref('');
const notes = ref('');
<\/script>

<template>
  <STextarea v-model="summary" label="Summary" :rows="2" />
  <STextarea v-model="notes" label="Notes" :rows="6" />
</template>`;
</script>

<template>
  <section class="space-y-6">
    <div>
      <h3 class="text-lg font-display font-extrabold text-mist">Rows</h3>
      <p class="text-sm text-leaf-muted mt-1">Set the initial height in lines. The default is four rows.</p>
    </div>
    <SCard>
      <SSpace direction="vertical" align="start">
        <STextarea v-model="summary" label="Summary" :rows="2" />
        <STextarea v-model="notes" label="Notes" :rows="6" />
      </SSpace>
    </SCard>
    <div class="pt-4 space-y-3">
      <p class="text-sm font-semibold text-rain-mint/80 uppercase tracking-wide">Usage</p>
      <SCode :code="code" />
    </div>
  </section>
</template>
