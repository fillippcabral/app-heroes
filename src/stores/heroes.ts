import { defineStore } from 'pinia'
import { http, superpowersEndpoint } from '../services/api'
import type { HeroResponse, CreateHeroRequest, UpdateHeroRequest, Superpower } from '../types/models'

export const useHeroesStore = defineStore('heroes', {
  state: () => ({
    item: [] as HeroResponse[],
    loading: false as boolean,
    superpowers: [] as Superpower[]
  }),
  actions: {
    async fetchAll() {
    this.loading = true
    try {
      const { data } = await http.get<any[]>('/api/heroes');
      console.log(data);
      this.item = (data || []).map(h => ({
        id: h.id ?? h.Id,
        nome: h.nome ?? h.Nome,
        nomeHeroi: h.nomeHeroi ?? h.NomeHeroi,
        dataNascimento: h.dataNascimento ?? h.DataNascimento,
        altura: h.altura ?? h.Altura,
        peso: h.peso ?? h.Peso,
        superpoderes: (h.superpoderes ?? h.Superpoderes ?? []).map((sp: any) => ({
          id: sp.id ?? sp.Id,
          nome: sp.nome ?? sp.Nome
        }))
      }))
      console.log("MAPPED", this.item);
    } finally {
      this.loading = false;
    }
  },
    async fetchOne(id: number) {
      const { data } = await http.get<any>(`/api/heroes/${id}`)
      const hero = {
        id: data.id ?? data.Id,
        nome: data.nome ?? data.Nome,
        nomeHeroi: data.nomeHeroi ?? data.NomeHeroi,
        dataNascimento: data.dataNascimento ?? data.DataNascimento,
        altura: data.altura ?? data.Altura,
        peso: data.peso ?? data.Peso,
        superpoderes: (data.superpoderes ?? data.Superpoderes ?? []).map((sp: any) => ({
          id: sp.id ?? sp.Id,
          nome: sp.nome ?? sp.Nome
        }))
      }
      return hero
    },
    async create(payload: CreateHeroRequest) {
      const { data } = await http.post<HeroResponse>('/api/heroes', payload);
      return data;
    },
    async update(id: number, payload: UpdateHeroRequest) {
      const { data } = await http.put<HeroResponse>(`/api/heroes/${id}`, payload);
      return data;
    },
    async remove(id: number) {
      await http.delete(`/api/heroes/${id}`)
      this.item = this.item.filter(h => h.id !== id)
    },
    async fetchSuperpowers() {
      try {
        const { data } = await http.get<any[]>(superpowersEndpoint().replace(http.defaults.baseURL!, ''))
        this.superpowers = (data || []).map(d => ({
          id: d.id ?? d.Id,
          nome: d.nome ?? d.Nome
        }))
      } catch {
        this.superpowers = []
      }
    },
  }
})