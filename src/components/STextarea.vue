<script setup lang="ts">
import { computed, useId } from 'vue';
import { cva } from 'class-variance-authority';

const {
	modelValue = '',
	label,
	placeholder,
	hint,
	error,
	size = 'medium',
	disabled = false,
	readonly = false,
	required = false,
	fullWidth = false,
	rows = 4,
	maxlength,
	resize = 'vertical',
	autoResize = false,
	showCount = false,
} = defineProps<{
	/** Textarea value (v-model) */
	modelValue?: string;
	/** Label shown above the field */
	label?: string;
	placeholder?: string;
	/** Helper text below the field */
	hint?: string;
	/** Error message — replaces the hint and turns the field red */
	error?: string;
	size?: 'small' | 'medium' | 'large';
	disabled?: boolean;
	readonly?: boolean;
	required?: boolean;
	fullWidth?: boolean;
	/** Number of visible rows */
	rows?: number;
	maxlength?: number;
	/** CSS resize behavior */
	resize?: 'none' | 'vertical' | 'horizontal' | 'both';
	/** Auto-grow height based on content */
	autoResize?: boolean;
	/** Show character count (requires maxlength) */
	showCount?: boolean;
}>();

const emit = defineEmits<{
	'update:modelValue': [value: string];
	input: [event: Event];
	focus: [event: FocusEvent];
	blur: [event: FocusEvent];
}>();

const inputId = useId();
const hasError = computed(() => Boolean(error));

const field = cva(
	'w-full font-body bg-garden-night text-mist placeholder:text-leaf-muted/50 border rounded-[var(--radius-field)] transition-colors duration-200 focus:outline-2 focus:outline-offset-0',
	{
		variants: {
			size: {
				small: 'text-sm py-1.5 px-3',
				medium: 'text-base py-2.5 px-4',
				large: 'text-lg py-3 px-5',
			},
			state: {
				default: 'border-leaf-muted/25 hover:border-leaf-muted/40 focus:border-rain-mint focus:outline-rain-mint/30',
				error: 'border-bloom-coral/60 focus:border-bloom-coral focus:outline-bloom-coral/30',
				disabled: 'border-leaf-muted/15 opacity-50 cursor-not-allowed',
			},
		},
		defaultVariants: {
			size: 'medium',
			state: 'default',
		},
	},
);

const resizeClass: Record<string, string> = {
	none: 'resize-none',
	vertical: 'resize-y',
	horizontal: 'resize-x',
	both: 'resize',
};

const state = computed(() => {
	if (disabled) return 'disabled';
	if (hasError.value) return 'error';
	return 'default';
});

const charCount = computed(() => modelValue.length);

function handleInput(event: Event) {
	const target = event.target as HTMLTextAreaElement;
	emit('update:modelValue', target.value);
	emit('input', event);

	if (autoResize) {
		target.style.height = 'auto';
		target.style.height = `${target.scrollHeight}px`;
	}
}
</script>

<template>
	<div :class="['flex flex-col gap-1.5', fullWidth ? 'w-full' : 'w-full max-w-xs']">
		<!-- Label -->
		<label
			v-if="label"
			:for="inputId"
			class="text-sm font-semibold text-mist"
		>
			{{ label }}
			<span v-if="required" class="text-bloom-coral" aria-hidden="true">*</span>
		</label>

		<!-- Textarea -->
		<textarea
			:id="inputId"
			:class="[
				field({ size, state }),
				autoResize ? 'resize-none overflow-hidden' : resizeClass[resize],
			]"
			:value="modelValue"
			:placeholder="placeholder"
			:disabled="disabled"
			:readonly="readonly"
			:required="required"
			:rows="rows"
			:maxlength="maxlength"
			:aria-invalid="hasError || undefined"
			:aria-describedby="error || hint ? `${inputId}-desc` : undefined"
			@input="handleInput"
			@focus="emit('focus', $event)"
			@blur="emit('blur', $event)"
		/>

		<!-- Footer: hint/error + char count -->
		<div class="flex items-center justify-between gap-2">
			<p
				v-if="error || hint"
				:id="`${inputId}-desc`"
				:class="['text-xs', hasError ? 'text-bloom-coral' : 'text-leaf-muted']"
			>
				{{ error || hint }}
			</p>
			<span v-else />
			<span
				v-if="showCount && maxlength"
				:class="[
					'text-xs ml-auto',
					charCount >= maxlength ? 'text-bloom-coral' : 'text-leaf-muted',
				]"
			>
				{{ charCount }}/{{ maxlength }}
			</span>
		</div>
	</div>
</template>
