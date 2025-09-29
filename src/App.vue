<template>
  <v-app>
    <v-app-bar flat>
      <v-container class="d-flex align-center justify-space-between">
        <div class="d-flex align-center" style="gap:.5rem;">
          <v-icon icon="mdi-shield-sword-outline"></v-icon>
          <span class="text-h6">Super-Heróis</span>
        </div>
        <div class="d-flex" style="gap:.5rem;">
          <RouterLink to="/">
            <v-btn prepend-icon="mdi-view-list">Listar Heróis</v-btn>
          </RouterLink>
          <RouterLink to="/heroes/new">
            <v-btn color="primary" prepend-icon="mdi-plus">Novo Herói</v-btn>
          </RouterLink>
        </div>
      </v-container>
    </v-app-bar>

    <v-main>
      <v-container class="py-6">
        <RouterView />
      </v-container>
    </v-main>

    <v-footer app class="justify-center">
      <small class="text-medium-emphasis">Frontend em VueJS</small>
    </v-footer>
  </v-app>
</template>