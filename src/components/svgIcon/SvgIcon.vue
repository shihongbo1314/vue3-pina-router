<template>
    <svg aria-hidden="true" :class="className" :width="width" :height="height">
        <use :xlink:href="symbolId" />
    </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    name: {
        type: String,
        required: true
    },
    className: {
        type: String,
        default: ''
    },
    width: {
        type: Number,
        default: 16
    },
    height: {
        type: Number,
        default: 16
    },
})

const symbolId = computed(() => `#icon-${props.name}`)
</script>