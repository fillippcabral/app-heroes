<template>
  <v-card>
    <v-toolbar flat>
      <v-toolbar-title>{{ isEdit ? 'Editar Herói' : 'Novo Herói' }}</v-toolbar-title>
    </v-toolbar>

    <v-divider />

    <v-card-text>
      <v-form @submit.prevent="submit" v-model="valid">
        <v-container class="px-0">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.nome"
                label="Nome"
                :rules="[rRequired]"
                required
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.nomeHeroi"
                label="Nome de Herói"
                :rules="[rRequired]"
                required
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="dateLocal"
                label="Data de Nascimento"
                type="date"
                :rules="[rRequired]"
                required
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model.number="form.altura"
                label="Altura (m)"
                type="number"
                step="0.01"
                :rules="[rRequired, rPositive]"
                required
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model.number="form.peso"
                label="Peso (kg)"
                type="number"
                step="0.01"
                :rules="[rRequired, rPositive]"
                required
              />
            </v-col>
            <v-col cols="12">
              <SuperpowerSelect v-model="form.superpoderesIds" />
            </v-col>
          </v-row>
        </v-container>

        <div class="d-flex ga-3 mt-4">
          <v-btn color="primary" type="submit" prepend-icon="mdi-content-save">{{ isEdit ? 'Salvar' : 'Cadastrar' }}</v-btn>
          <RouterLink to="/">
            <v-btn variant="tonal" prepend-icon="mdi-arrow-left">Cancelar</v-btn>
          </RouterLink>
        </div>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { reactive, computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SuperpowerSelect from '../components/SuperpowerSelect.vue'
import type { CreateHeroRequest, HeroResponse, UpdateHeroRequest } from '../types/models'
import { useHeroesStore } from '../stores/heroes'

const route = useRoute();
const router = useRouter();
const store = useHeroesStore();
const isEdit = computed(() => !!route.params.id);

const form = reactive<CreateHeroRequest>({
  nome: '',
  nomeHeroi: '',
  dataNascimento: new Date().toISOString(),
  altura: 0.00,
  peso: 0,
  superpoderesIds: []
})

const valid = ref<boolean>(false);
const dateLocal = ref<string>('');

const rRequired = (v: any) => (!!v || v === 0) || 'Obrigatório';
const rPositive = (v: number) => (v > 0) || 'Deve ser maior que zero';

onMounted(async () => {
  if (isEdit.value) {
    const id = Number(route.params.id);
    const hero = await store.fetchOne(id);
    fillFrom(hero);
  } else {
    setLocalFromIso(form.dataNascimento);
  }
  if (!store.superpowers.length) await store.fetchSuperpowers();
})

function fillFrom(hero: HeroResponse) {
  form.nome = hero.nome;
  form.nomeHeroi = hero.nomeHeroi;
  form.dataNascimento = hero.dataNascimento;
  form.altura = hero.altura;
  form.peso = hero.peso;
  form.superpoderesIds = hero.superpoderes.map(s => s.id);
  setLocalFromIso(hero.dataNascimento);
}

function setLocalFromIso(iso: string) {
  const d = new Date(iso);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  dateLocal.value = `${yyyy}-${mm}-${dd}`;
}

watch(dateLocal, (v) => {
  if (!v) return
  form.dataNascimento = new Date(v + 'T00:00:00').toISOString();
})

async function submit() {
  if (!valid.value) return
  if (isEdit.value) {
    const id = Number(route.params.id);
    const payload: UpdateHeroRequest = { ...form };
    await store.update(id, payload);
  } else {
    await store.create(form);
  }

  router.push(`/`);
}
</script>