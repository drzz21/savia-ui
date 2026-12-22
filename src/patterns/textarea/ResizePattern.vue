<script setup lang="ts">
import { ref } from 'vue';
import STextarea from '../../components/STextarea.vue';
import SSpace from '../../components/SSpace.vue';
import SCard from '../../components/SCard.vue';
import SCode from '../../components/SCode.vue';

const none = ref('');
const vertical = ref('');
const horizontal = ref('');
const both = ref('');

const code = `<script setup>
${'import'} { ref } from 'vue';
${'import'} { STextarea } from 'savia-ui';

const none = ref('');
const vertical = ref('');
const horizontal = ref('');
const both = ref('');
<\/script>

<template>
  <STextarea v-model="none" label="None" resize="none" />
  <STextarea v-model="vertical" label="Vertical" resize="vertical" />
  <STextarea v-model="horizontal" label="Horizontal" resize="horizontal" />
  <STextarea v-model="both" label="Both" resize="both" />
</template>`;
</script>

<template>
  <section class="space-y-6">
    <div>
      <h3 class="text-lg font-display font-extrabold text-mist">Resize</h3>
      <p class="text-sm text-leaf-muted mt-1">Drag the corner of each resizable field. Vertical resizing is the default.</p>
    </div>
    <SCard>
      <SSpace direction="vertical" align="start">
        <STextarea v-model="none" label="None" resize="none" />
        <STextarea v-model="vertical" label="Vertical" resize="vertical" />
        <STextarea v-model="horizontal" label="Horizontal" resize="horizontal" />
        <STextarea v-model="both" label="Both" resize="both" />
      </SSpace>
    </SCard>
    <div class="pt-4 space-y-3">
      <p class="text-sm font-semibold text-rain-mint/80 uppercase tracking-wide">Usage</p>
      <SCode :code="code" />
    </div>
  </section>
</template>
