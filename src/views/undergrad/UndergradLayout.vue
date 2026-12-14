<script setup>
import InnerLayout from "@/views/InnerLayout.vue";
import TwoColumnLayout from "@/views/TwoColumnLayout.vue";
import UndergradNav from "@/views/undergrad/UndergradNav.vue";
</script>

<template>
  <inner-layout>
    <two-column-layout>

      <template #left-top>
        <undergrad-nav />
      </template>

      <template #right-side>
        <router-view />
      </template>

    </two-column-layout>
  </inner-layout>
</template>