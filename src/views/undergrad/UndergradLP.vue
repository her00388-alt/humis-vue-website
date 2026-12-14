
<script setup>
import InnerLayout from "@/views/InnerLayout.vue";
import TwoColumnLayout from "@/views/TwoColumnLayout.vue";
import UndergradNav from "@/views/undergrad/UndergradNav.vue";
import Image from "@/assets/files/Screenshot 2026-12-13 203948.png";

</script>

<template>
  <inner-layout>
    <section class="undergrad-page">

      <h1>Undergraduate Students</h1>

      <two-column-layout>
        <template #left-top>
          <undergrad-nav />
        </template>

        <template #right-side>
          <section class="undergrad-content">

            <img :src="Image" alt="Students Studying">

            <p>
              History lies at the center of a liberal arts education.
              History courses convey our collective knowledge of the
              human past and emphasize written and oral skills,
              analysis and critical thinking, and the ability to assess
              conflicting interpretations. These skills prepare
              students for the responsibilities of citizenship and
              cultivate an awareness of the complexities of life.
              History provides valuable preparation for careers in
              university and college teaching and research, primary
              and secondary education, law, government, public service,
              journalism, libraries and museums, international
              business, and medicine.
            </p>

            <a href="#" class="more-link">
              &gt;&gt; More Reasons to Study History
            </a>

          </section>
        </template>
      </two-column-layout>

    </section>
  </inner-layout>
</template>


<style scoped>
.undergrad-page {
  h1 {
    margin-bottom: 20px;
    font-size: 30px;
    text-align: center;
    text-decoration: underline;
  }

  .undergrad-content {
    img {
      width: 100%;
      height: auto;
      display: block;
      margin-bottom: 20px;
    }

    p {
      line-height: 1.5;
      font-size: 0.85rem;
      margin-bottom: 20px;
    }

    .more-link {
      font-size: 0.8rem;
      font-weight: bold;
      color: var(--burgundy);
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }
  }
}
</style>

