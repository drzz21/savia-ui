<script setup lang="ts">
import ApiTable, { type ApiProp, type ApiEvent } from '../shared/ApiTable.vue';

const props: ApiProp[] = [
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

const events: ApiEvent[] = [
  ['update:modelValue', 'string', 'Emits the new value for v-model.'],
  ['input', 'Event', 'Fires when the user edits the text.'],
  ['focus', 'FocusEvent', 'Fires when the field gains focus.'],
  ['blur', 'FocusEvent', 'Fires when the field loses focus.'],
];
</script>

<template>
  <ApiTable :props="props" :events="events" />
</template>
