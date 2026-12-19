<script setup>
import {useRoute} from 'vue-router';
import {computed} from "vue";

const route = useRoute();

</script>

<template>

  <section class="undergrad-nav">
    <h4>Undergraduate Students</h4>

    <div class="links">

      <router-link :to="{ name: 'advising'}">Advising</router-link>

      <router-link :to="{ name: 'advising'}">Requirements</router-link>

    </div>

  </section>
</template>

<style scoped>
section.undergrad-nav {

  div.links {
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

  }
}
</style>