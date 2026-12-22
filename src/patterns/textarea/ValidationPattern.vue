<script setup lang="ts">
import { ref } from 'vue';
import STextarea from '../../components/STextarea.vue';
import SSpace from '../../components/SSpace.vue';
import SCard from '../../components/SCard.vue';
import SCode from '../../components/SCode.vue';

const bio = ref('');

const code = `<script setup>
${'import'} { ref } from 'vue';
${'import'} { STextarea } from 'savia-ui';

const bio = ref('');
<\/script>

<template>
  <STextarea v-model="bio" label="Bio" hint="Write a short introduction." :error="bio.trim().length > 0 && bio.trim().length < 5 ? 'Enter at least five characters.' : ''" />
</template>`;
</script>

<template>
  <section class="space-y-6">
    <div>
      <h3 class="text-lg font-display font-extrabold text-mist">Validation</h3>
      <p class="text-sm text-leaf-muted mt-1">Enter at least five characters to replace the error with the hint. Clear the field to start again.</p>
    </div>
    <SCard>
      <SSpace direction="vertical" align="start">
        <STextarea v-model="bio" label="Bio" hint="Write a short introduction." :error="bio.trim().length > 0 && bio.trim().length < 5 ? 'Enter at least five characters.' : ''" />
      </SSpace>
    </SCard>
    <div class="pt-4 space-y-3">
      <p class="text-sm font-semibold text-rain-mint/80 uppercase tracking-wide">Usage</p>
      <SCode :code="code" />
    </div>
  </section>
</template>
