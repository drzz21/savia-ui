<script setup lang="ts">
import BasicPattern from '../patterns/textarea/BasicPattern.vue';
import SizesPattern from '../patterns/textarea/SizesPattern.vue';
import StatesPattern from '../patterns/textarea/StatesPattern.vue';
import ValidationPattern from '../patterns/textarea/ValidationPattern.vue';
import RowsPattern from '../patterns/textarea/RowsPattern.vue';
import ResizePattern from '../patterns/textarea/ResizePattern.vue';
import AutoResizePattern from '../patterns/textarea/AutoResizePattern.vue';
import CharacterCountPattern from '../patterns/textarea/CharacterCountPattern.vue';
import FullWidthPattern from '../patterns/textarea/FullWidthPattern.vue';
import EventsPattern from '../patterns/textarea/EventsPattern.vue';
import ApiPattern from '../patterns/textarea/ApiPattern.vue';
</script>

<template>
  <div class="space-y-16">
    <h2 class="font-display text-3xl font-extrabold tracking-tight text-mist">Textarea</h2>

    <div id="basic"><BasicPattern /></div>
    <hr class="border-leaf-muted/30 my-4" />
    <div id="sizes"><SizesPattern /></div>
    <hr class="border-leaf-muted/30 my-4" />
    <div id="states"><StatesPattern /></div>
    <hr class="border-leaf-muted/30 my-4" />
    <div id="validation"><ValidationPattern /></div>
    <hr class="border-leaf-muted/30 my-4" />
    <div id="rows"><RowsPattern /></div>
    <hr class="border-leaf-muted/30 my-4" />
    <div id="resize"><ResizePattern /></div>
    <hr class="border-leaf-muted/30 my-4" />
    <div id="auto-resize"><AutoResizePattern /></div>
    <hr class="border-leaf-muted/30 my-4" />
    <div id="character-count"><CharacterCountPattern /></div>
    <hr class="border-leaf-muted/30 my-4" />
    <div id="full-width"><FullWidthPattern /></div>
    <hr class="border-leaf-muted/30 my-4" />
    <div id="events"><EventsPattern /></div>
    <hr class="border-leaf-muted/30 my-4" />
    <div id="api"><ApiPattern /></div>
  </div>
</template>
