<script setup>

import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/views/undergrad-students/UndergradNav.vue";
import Advising from "@/views/undergrad-students/Advising.vue";
</script>

<template>
  <inner-layout>
    <h2>Undergraduate Students</h2>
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