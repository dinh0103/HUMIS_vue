<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const isOnOverview = computed(() => route.name === 'undergrad-overview');
</script>

<template>
  <nav class="undergrad-nav">
    <h4 v-if="!isOnOverview">Undergraduate Students</h4>

    <router-link :to="{ name: 'advising' }">Advising</router-link>
    <router-link :to="{ name: 'requirements' }">Requirements</router-link>
    <router-link :to="{ name: 'scholarships' }">Scholarships</router-link>


  </nav>
</template>

<style scoped>
nav.undergrad-nav {
  display: flex;
  flex-direction: column;
  font-size: 0.75rem;
  gap: 4px;

  a {
    color: var(--black);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }

    &.router-link-active {
      font-weight: bold;
    }
  }

  p {
    margin-top: -0.2rem;
  }
}
</style>