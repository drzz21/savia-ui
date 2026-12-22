<script setup lang="ts">
import { ref } from 'vue';
import STextarea from '../../components/STextarea.vue';
import SSpace from '../../components/SSpace.vue';
import SCard from '../../components/SCard.vue';
import SCode from '../../components/SCode.vue';

const required = ref('');

const code = `<script setup>
${'import'} { ref } from 'vue';
${'import'} { STextarea } from 'savia-ui';

const reason = ref('');
<\/script>

<template>
  <STextarea label="Disabled" model-value="Unavailable" disabled />
  <STextarea label="Read only" model-value="You can copy this text." readonly />
  <STextarea v-model="reason" label="Reason" required />
</template>`;
</script>

<template>
  <section class="space-y-6">
    <div>
      <h3 class="text-lg font-display font-extrabold text-mist">States</h3>
      <p class="text-sm text-leaf-muted mt-1">Try selecting the read-only text. The disabled field cannot receive focus. The asterisk marks a required field.</p>
    </div>
    <SCard>
      <SSpace direction="vertical" align="start">
        <STextarea label="Disabled" model-value="Unavailable" disabled />
        <STextarea label="Read only" model-value="You can copy this text." readonly />
        <STextarea v-model="required" label="Required" required />
      </SSpace>
    </SCard>
    <div class="pt-4 space-y-3">
      <p class="text-sm font-semibold text-rain-mint/80 uppercase tracking-wide">Usage</p>
      <SCode :code="code" />
    </div>
  </section>
</template>
