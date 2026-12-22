<script setup lang="ts">
const props = [
  ['modelValue', 'string', "''", 'Current text, bound with v-model.'],
  ['label', 'string', '-', 'Label above the field.'],
  ['placeholder', 'string', '-', 'Text shown when empty.'],
  ['hint', 'string', '-', 'Help text below the field.'],
  ['error', 'string', '-', 'Replaces the hint and marks the field invalid.'],
  ['size', 'small | medium | large', 'medium', 'Font size and padding.'],
  ['disabled', 'boolean', 'false', 'Prevents focus and editing.'],
  ['readonly', 'boolean', 'false', 'Allows selection but prevents editing.'],
  ['required', 'boolean', 'false', 'Requires a value and adds an asterisk to the label.'],
  ['fullWidth', 'boolean', 'false', 'Removes the default maximum width.'],
  ['rows', 'number', '4', 'Initial number of visible lines.'],
  ['maxlength', 'number', '-', 'Limits the length of user input.'],
  ['resize', 'none | vertical | horizontal | both', 'vertical', 'Allowed directions for manual resizing.'],
  ['autoResize', 'boolean', 'false', 'Adjusts height on input and overrides resize.'],
  ['showCount', 'boolean', 'false', 'Shows the character count when maxlength is set.'],
];

const events = [
  ['update:modelValue', 'string', 'Emits the new value for v-model.'],
  ['input', 'Event', 'Fires when the user edits the text.'],
  ['focus', 'FocusEvent', 'Fires when the field gains focus.'],
  ['blur', 'FocusEvent', 'Fires when the field loses focus.'],
];

const tables = [
  { title: 'Props', columns: ['Name', 'Type', 'Default', 'Description'], rows: props },
  { title: 'Events', columns: ['Name', 'Payload', 'Description'], rows: events },
];
</script>

<template>
  <section class="space-y-6">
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
