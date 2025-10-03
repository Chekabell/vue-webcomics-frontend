<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'

const email = ref('')
const password = ref('')
const authStore = useAuthStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)
const user = computed(() => authStore.user)
const authError = computed(() => authStore.errorMessage)

const logout = () => {
  authStore.logout()
}

const login = () => {
  authStore.login({email: email.value, password: password.value})
}

onMounted(() => {
  const token = localStorage.getItem('authToken')
  if (token) {
    authStore.isAuthenticated = true
    authStore.getUser()
  }
})
</script>

<template>
  <header>
    <nav>
      <ul>
        <li><router-link to="/">Главная</router-link></li>
        <li><router-link to="/comics">Комиксы</router-link></li>
        <li><router-link to="/user">Пользователи</router-link></li>
      </ul>
      <div v-if="isAuthenticated && user">
        Welcome, {{ user.name }}
        <button @click="logout">Logout</button>
      </div>
      <div v-else>
        <form @submit.prevent="login">
          <div>
            <label for="email">Email:</label>
            <input v-model="email" type="email" id="email" required/>
          </div>
          <div>
            <label for="password">Password:</label>
            <input v-model="password" type="password" id="password" required/>
          </div>
          <button type="submit">Login</button>
          <p v-if="authError" class="error">{{ authError }}</p>
        </form>
      </div>
    </nav>
  </header>
  <router-view></router-view>
</template>

<style scoped>
  .error{
    color: red
  }
</style>
