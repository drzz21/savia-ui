<script setup lang="ts">
import { computed, ref } from 'vue';
import Prism from 'prismjs';

const { code, language = 'vue' } = defineProps<{
	/** The code string to display */
	code: string;
	/** Language for syntax highlighting */
	language?: string;
}>();

const copied = ref(false);

/** Map language prop to Prism grammar */
const grammarMap: Record<string, string> = {
	vue: 'markup',
	html: 'markup',
	xml: 'markup',
	svg: 'markup',
	css: 'css',
	js: 'javascript',
	javascript: 'javascript',
	ts: 'javascript',
	typescript: 'javascript',
};

const highlightedCode = computed(() => {
	const lang = grammarMap[language] || 'markup';
	const grammar = Prism.languages[lang];
	if (grammar) {
		return Prism.highlight(code, grammar, lang);
	}
	// Fallback: try javascript grammar for typescript-like content
	if (Prism.languages['javascript']) {
		return Prism.highlight(code, Prism.languages['javascript'], 'javascript');
	}
	// Last resort: escape HTML
	return code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
});

async function copyCode() {
	await navigator.clipboard.writeText(code);
	copied.value = true;
	setTimeout(() => {
		copied.value = false;
	}, 2000);
}
</script>

<template>
	<div class="rounded-[var(--radius-panel)] border border-leaf-muted/15 overflow-hidden bg-[#0a1a1c]">
		<!-- Editor header -->
		<div class="flex items-center justify-between px-4 py-2.5 bg-[#0d2022] border-b border-leaf-muted/10">
			<div class="flex items-center gap-1.5">
				<span class="w-2.5 h-2.5 rounded-full bg-bloom-coral/70"></span>
				<span class="w-2.5 h-2.5 rounded-full bg-[#f5d565]/70"></span>
				<span class="w-2.5 h-2.5 rounded-full bg-rain-mint/70"></span>
			</div>
			<div class="flex items-center gap-3">
				<span class="text-[10px] text-leaf-muted/60 font-mono uppercase tracking-wider">{{ language }}</span>
				<button
					class="text-[10px] text-leaf-muted/50 hover:text-rain-mint font-mono uppercase tracking-wider transition-colors cursor-pointer"
					@click="copyCode"
				>
					{{ copied ? 'Copied!' : 'Copy' }}
				</button>
			</div>
		</div>

		<!-- Code body -->
		<div class="overflow-x-auto p-4">
			<pre class="prism-code"><code v-html="highlightedCode" /></pre>
		</div>
	</div>
</template>

<style lang="scss">
$syntax-green: #7ee787;
$syntax-blue: #79c0ff;
$syntax-coral: #ff7b72;

.prism-code {
	background: transparent;
	margin: 0;
	padding: 0;
	overflow: visible;
	font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
	font-size: 0.75rem;
	line-height: 1.6;
	counter-reset: line;

	code {
		display: block;
		white-space: pre;
	}

	.line {
		display: inline-block;
		width: 100%;
	}

	code::before {
		display: none;
	}

	.token {
		&.comment,
		&.prolog,
		&.doctype,
		&.cdata {
			color: #6a9955;
		}

		&.punctuation {
			color: #9eabb8;
		}

		&.tag,
		&.tag .punctuation {
			color: $syntax-green;
		}

		&.attr-name {
			color: $syntax-blue;
		}

		&.attr-value,
		&.attr-value .punctuation,
		&.string {
			color: #a5d6ff;
		}

		&.keyword {
			color: $syntax-coral;
		}

		&.function {
			color: #d2a8ff;
		}

		&.number,
		&.boolean {
			color: $syntax-blue;
		}

		&.operator {
			color: $syntax-coral;
		}

		&.class-name,
		&.builtin {
			color: #ffa657;
		}

		&.property {
			color: $syntax-blue;
		}

		&.selector {
			color: $syntax-green;
		}

		&.important,
		&.bold {
			font-weight: bold;
		}

		&.italic {
			font-style: italic;
		}
	}
}
</style>
