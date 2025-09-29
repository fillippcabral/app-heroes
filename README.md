# Heroes Frontend (Vue 3 + Vite + TypeScript)

Frontend simples para consumir a **Heroes API** (.NET) com CRUD de heróis e seleção de superpoderes.

## Requisitos
- Node 18+
- Backend rodando e acessível (por padrão em `http://localhost:5187`).

## Configuração
1. Copie o arquivo `.env.example` para `.env` e ajuste a URL da API, se necessário:
   ```bash
   cp .env.example .env
   # Edite VITE_API_BASE_URL conforme sua porta/host
   ```
2. Instale as dependências e rode:
   ```bash
   npm install
   npm run dev
   ```
   A aplicação abrirá em `http://localhost:5173`.

## Endpoints esperados
A aplicação consome os seguintes endpoints (ajuste conforme seu backend):
- `GET    /api/heroes` — lista
- `GET    /api/heroes/{id}` — detalhes
- `POST   /api/heroes` — cria
- `PUT    /api/heroes/{id}` — atualiza
- `DELETE /api/heroes/{id}` — remove

Para popular o select de superpoderes, o frontend tenta acessar (por padrão):
- `GET /api/superpower` → retorna `[{ id, nome }]`

Caso seu backend exponha os superpoderes em uma rota diferente (ex.: `/api/heroes/superpoderes`), defina no `.env`:
```env
VITE_SUPERPOWERS_ENDPOINT=http://localhost:5187/api/heroes/superpoderes
```

## Notas sobre formatos
O backend espera/retorna os DTOs conforme:
- `HeroResponse`: `{ id, nome, nomeHeroi, dataNascimento (ISO), altura, peso, superpoderes: [{ id, nome }] }`
- `CreateHeroRequest` / `UpdateHeroRequest`: `{ nome, nomeHeroi, dataNascimento (ISO), altura, peso, superpoderesIds: number[] }`

## Dicas
- Swagger do backend: `http://localhost:51537/swagger`
- Atualize `VITE_API_BASE_URL`.
- CORS: garanta que o backend permita o origin do Vite (`http://localhost:5173`). No .NET, adicione uma policy de CORS se necessário.

## UI
Agora as telas **Lista** e **Novo/Editar** usam **Vuetify 3** (v-data-table, v-form, v-text-field, v-select, v-btn, etc.). Caso não veja ícones, verifique se o pacote `@mdi/font` foi instalado (já incluído) e se o CSS foi importado em `main.ts`.
