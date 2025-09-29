<template>
  <section v-if="hero">
    <div class="row">
      <div class="col-12">
        <h2>#{{ hero.id }} - {{ hero.nomeHeroi }}</h2>
        <p><strong>Nome:</strong> {{ hero.nome }}</p>
        <p><strong>Nascimento:</strong> {{ new Date(hero.dataNascimento).toLocaleDateString() }}</p>
        <p><strong>Altura:</strong> {{ hero.altura.toFixed(2) }} m</p>
        <p><strong>Peso:</strong> {{ hero.peso.toFixed(2) }} kg</p>
        <p><strong>Superpoderes:</strong>
          <span v-for="sp in hero.superpoderes" :key="sp.id" class="pill">{{ sp.nome }}</span>
        </p>
      </div>
    </div>

    <div class="actions">
      <RouterLink :to="`/heroes/${hero.id}/edit`">Editar</RouterLink>
      <RouterLink to="/">Voltar</RouterLink>
    </div>
  </section>
  <p v-else>Carregando...</p>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import type { HeroResponse } from '../types/models'
  import { useHeroesStore } from '../stores/heroes'
  const route = useRoute()
  const store = useHeroesStore()

  const hero = ref<HeroResponse | null>(null)

  onMounted(async () => {
    const id = Number(route.params.id)
    hero.value = await store.fetchOne(id)
  })
</script>