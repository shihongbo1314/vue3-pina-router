<template>
    <RouterView />
</template>

<script setup>
import { RouterView } from 'vue-router'
import { publicStore } from '@/stores/publicStore'
const publicStoreData = publicStore()

</script>

<style scoped>

</style>