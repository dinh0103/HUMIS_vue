<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/views/undergrad-students/UndergradNav.vue";

const route = useRoute();
const isOnOverview = computed(() => route.name === 'undergrad-overview');
</script>

<template>
  <inner-layout>
    <h2 v-if="isOnOverview">Undergraduate Students</h2>
    <two-column-layout>
      <template #left-top>
        <undergrad-nav/>
      </template>

      <template #right-side>
        <router-view/>
      </template>

    </two-column-layout>

  </inner-layout>
</template>

<style scoped>

</style>