<template>
  <v-card>
    <v-card-title class="d-flex align-center justify-space-between">
      <span class="text-h6">Lista de Heróis</span>
    </v-card-title>

    <!-- v-data-table -->
    <v-data-table
      :headers="headers"
      :items="store.item"
      :loading="store.loading"
      :item-value="'id'"
      loading-text="Carregando..."
    >
      <template #item.altura="{ value }">
        {{ Number(value).toFixed(2) }} m
      </template>

      <template #item.peso="{ value }">
        {{ Number(value).toFixed(2) }} kg
      </template>

      <template #item.superpoderes="{ item }">
        <div class="d-flex flex-wrap" style="gap:.25rem;">
          <v-chip
            v-for="sp in item.superpoderes"
            :key="sp.id"
            size="small"
            variant="outlined"
          >
            {{ sp.nome ?? sp.nome }}
          </v-chip>
        </div>
      </template>

      <template #item.actions="{ item }">
        <div class="d-flex" style="gap:.25rem;">
          <RouterLink :to="`/heroes/${item.id}/edit`">
            <v-btn size="small" variant="text" icon="mdi-pencil"></v-btn>
          </RouterLink>
          <v-btn size="small" variant="text" color="error" icon="mdi-delete" @click="del(item.id)"></v-btn>
        </div>
      </template>

      <template #no-data>
        <v-alert type="info" text="Nenhum herói cadastrado." />
      </template>
    </v-data-table>

  </v-card>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useHeroesStore } from '../stores/heroes'

const store = useHeroesStore()

const headers = [
  { title: 'ID', value: 'id', sortable: true },
  { title: 'Nome', value: 'nome', sortable: true },
  { title: 'Nome de Herói', value: 'nomeHeroi', sortable: true },
  { title: 'Altura', value: 'altura', sortable: true },
  { title: 'Peso', value: 'peso', sortable: true },
  { title: 'Superpoderes', value: 'superpoderes', sortable: false },
  { title: 'Ações', value: 'actions', sortable: false }
]

onMounted(() => {
  store.fetchAll()
})

async function del(id: number) {
  if (confirm(`Excluir herói #${id}?`)) {
    await store.remove(id)
  }
}
</script>