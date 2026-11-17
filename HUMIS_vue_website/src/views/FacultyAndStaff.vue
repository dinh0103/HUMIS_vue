<script setup>
import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import FacultyContactCard from "@/components/FacultyContactCard.vue";
</script>

<template>

  <inner-layout>

    <p>Faculty Page</p>

    <two-column-layout>
      <template #left-top>
        Faculty and staff content for the top left corner

      </template>
    </two-column-layout>

  </inner-layout>

</template>

<style scoped>

</style>