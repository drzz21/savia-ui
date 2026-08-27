// savia-ui — entry point de la librería
import './style.css';

export { default as SButton } from './components/SButton.vue';
export { default as SCard } from './components/SCard.vue';
export { default as SCode } from './components/SCode.vue';
export { default as SBadge } from './components/SBadge.vue';
export { default as SAccordion } from './components/SAccordion.vue';
export { default as SAccordionItem } from './components/SAccordionItem.vue';
export { default as SFileUpload } from './components/SFileUpload.vue';
export { default as SStepper } from './components/SStepper.vue';
export { default as SModal } from './components/SModal.vue';
export { default as STabs } from './components/STabs.vue';
export { default as STabPanel } from './components/STabPanel.vue';
export { default as SLoader } from './components/SLoader.vue';
export { default as SBreadcrumbs } from './components/SBreadcrumbs.vue';

// ── Layout ────────────────────────────────────────────────────────
export { default as SDivider } from './components/SDivider.vue';
export { default as SFlex } from './components/SFlex.vue';
export { default as SGrid } from './components/SGrid.vue';
export { default as SSpace } from './components/SSpace.vue';
export { default as SMasonry } from './components/SMasonry.vue';

// ── Forms ─────────────────────────────────────────────────────────
export { default as SInputText } from './components/SInputText.vue';
export { default as SCheckbox } from './components/SCheckbox.vue';
export { default as SRadio } from './components/SRadio.vue';
export { default as SKnob } from './components/SKnob.vue';
export { default as SSlider } from './components/SSlider.vue';
export { default as SOtp } from './components/SOtp.vue';
export { default as SForm } from './components/SForm.vue';
export { default as SFormField } from './components/SFormField.vue';
export { default as STextarea } from './components/STextarea.vue';
export { default as SToast } from './components/SToast.vue';
export { default as STable } from './components/STable.vue';
export { useToast } from './composables/useToast';
export type { Toast, ToastOptions, ToastVariant, ToastPosition } from './composables/useToast';
