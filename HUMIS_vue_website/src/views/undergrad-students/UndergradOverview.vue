<script setup>
</script>

<template>
  <section class="overview">
    <img src="@/assets/files/undergrad.png" alt="Students in class"/>

    <p>
      History lies at the center of a liberal arts education. History courses convey our collective
      knowledge of the human past and emphasize written and oral skills, analysis and critical thinking,
      and the ability to assess conflicting interpretations. These skills prepare students for the
      responsibilities of citizenship and cultivate an awareness of the complexities of life. History
      provides valuable preparation for careers in university and college teaching and research, primary
      and secondary education, law, government, public service, journalism, libraries and museums,
      international business, and medicine.
    </p>

    <p class="more">>> More reasons to study history</p>
  </section>
</template>

<style scoped>
section.overview {
  img {
    width: 100%;
    border-radius: 12px;
    display: block;
  }

  p {
    font-size: 0.8rem;
    text-align: justify;
  }

  p.more {
    color: var(--burgundy);
    font-weight: bold;
    font-size: 0.7rem;
    text-transform: uppercase;
    text-decoration: none;
  }
}
</style>