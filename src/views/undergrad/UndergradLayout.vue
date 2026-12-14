<script setup>
import { useRoute } from "vue-router";

const route = useRoute();
import InnerLayout from "@/views/InnerLayout.vue";
import TwoColumnLayout from "@/views/TwoColumnLayout.vue";
</script>

<template>
  <inner-layout>
    <h1 v-if="route.name === 'undergrad-lp'">
      Undergraduate Students
    </h1>
    <two-column-layout>

      <template #left-top>
        <router-view name="sidenav" />
      </template>

      <template #right-side>
        <router-view />
      </template>

    </two-column-layout>
  </inner-layout>
</template>

<style scoped>
h1 {
  margin-bottom: 20px;
  font-size: 30px;
  text-align: center;
  text-decoration: underline;
}
</style>