<script setup lang="ts">
import { ref } from 'vue';
import STextarea from '../../components/STextarea.vue';
import SSpace from '../../components/SSpace.vue';
import SCard from '../../components/SCard.vue';
import SCode from '../../components/SCode.vue';

const text = ref('');
const lastEvent = ref('None');

const code = `<script setup>
${'import'} { ref } from 'vue';
${'import'} { STextarea } from 'savia-ui';

const text = ref('');
const lastEvent = ref('None');
<\/script>

<template>
  <STextarea v-model="text" label="Message" @focus="lastEvent = 'focus'" @input="lastEvent = 'input'" @blur="lastEvent = 'blur'" />
  <p aria-live="polite">Last event: {{ lastEvent }}</p>
</template>`;
</script>

<template>
  <section class="space-y-6">
    <div>
      <h3 class="text-lg font-display font-extrabold text-mist">Events</h3>
      <p class="text-sm text-leaf-muted mt-1">Focus the field, type, then leave it to see the latest event.</p>
    </div>
    <SCard>
      <SSpace direction="vertical" align="start">
        <STextarea v-model="text" label="Message" @focus="lastEvent = 'focus'" @input="lastEvent = 'input'" @blur="lastEvent = 'blur'" />
        <p aria-live="polite">Last event: {{ lastEvent }}</p>
      </SSpace>
    </SCard>
    <div class="pt-4 space-y-3">
      <p class="text-sm font-semibold text-rain-mint/80 uppercase tracking-wide">Usage</p>
      <SCode :code="code" />
    </div>
  </section>
</template>
