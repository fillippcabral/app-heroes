<template>
  <v-card flat>
    <v-card-title class="px-0">Superpoderes</v-card-title>
    <v-card-text class="px-0">
      <v-select
        :items="items"
        v-model="internal"
        label="Selecione superpoderes"
        item-title="nome"
        item-value="id"
        multiple
        chips
        closable-chips
        hide-details="auto"
      />
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">

import { computed, onMounted, ref, watch } from 'vue'
import { useHeroesStore } from '../stores/heroes'
import type { Superpower } from '../types/models'

const props = defineProps<{ modelValue: number[] }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: number[]): void }>()

const store = useHeroesStore()
const internal = ref<number[]>(props.modelValue ?? [])

const items = computed<Superpower[]>(() => store.superpowers)

watch(() => props.modelValue, (v) => {
  if (JSON.stringify(v) !== JSON.stringify(internal.value)) internal.value = v ?? []
})

watch(internal, (v) => emit('update:modelValue', v))

onMounted(() => {
  if (!store.superpowers.length) store.fetchSuperpowers()
})

</script>