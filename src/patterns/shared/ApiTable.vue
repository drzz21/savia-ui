<script setup lang="ts">
import { computed } from 'vue';

export type ApiProp = [name: string, type: string, defaultValue: string, description: string];
export type ApiEvent = [name: string, payload: string, description: string];

const { props = [], events = [] } = defineProps<{
  props?: ApiProp[];
  events?: ApiEvent[];
}>();

const tables = computed(() => [
  { title: 'Props', columns: ['Name', 'Type', 'Default', 'Description'], rows: props },
  { title: 'Events', columns: ['Name', 'Payload', 'Description'], rows: events },
].filter(table => table.rows.length > 0));
</script>

<template>
  <section v-if="tables.length" class="space-y-6">
    <h3 class="text-lg font-display font-extrabold text-mist">API</h3>
    <div v-for="table in tables" :key="table.title" class="overflow-x-auto">
      <table class="w-full text-left text-sm text-leaf-muted">
        <caption class="pb-3 text-left font-semibold text-mist">{{ table.title }}</caption>
        <thead>
          <tr>
            <th v-for="column in table.columns" :key="column" scope="col" class="p-3 text-mist">{{ column }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in table.rows" :key="row[0]" class="border-t border-leaf-muted/20">
            <th scope="row" class="p-3 font-mono text-rain-mint">{{ row[0] }}</th>
            <td v-for="(cell, index) in row.slice(1)" :key="index" class="p-3">{{ cell }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
