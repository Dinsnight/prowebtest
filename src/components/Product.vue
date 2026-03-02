<script setup>
import {useProductStore} from "@/store/productStore.js";
import {computed} from "vue";

useProductStore().getProduct()

const productStore = useProductStore()

const product = computed(()=>productStore.state.products);
</script>

<template>
<pre>{{product}}</pre>
</template>

<style scoped>

</style>