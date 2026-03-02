<script setup>
import {computed, nextTick, onMounted, ref, watch} from "vue";
import {useProductStore} from "@/store/productStore.js";

const productStore = useProductStore()
const search = ref('');
const inputRef = ref(null);
const cart = ref([])
const modalVisible = ref(false);
const selectedProduct = ref(null);

const loading = computed(()=>productStore.state.loading);
const filteredProducts = computed(()=>productStore.filteredProducts)

const  openModal = (product)=>{
    modalVisible.value = true;
    selectedProduct.value = product;
}

const confirmedAddToCart = ()=>{
    if (!cart.value.includes(selectedProduct.value.title)){
        cart.value.push(selectedProduct.value.title)
    }
    modalVisible.value = false
}
const closeModal= ()=>{
    modalVisible.value = false;
}

const deleteProduct = (id)=>{
    cart.value.splice(id,1)
}

onMounted(()=>{
    useProductStore().getProduct()
    nextTick(()=>{
        inputRef.value.focus()
    })
})

watch(search,(newVall)=>{
    productStore.state.search = newVall
})
</script>

<template>
<div class="container text-center">
    <div v-if="cart.length > 0" class="cart-container rounded">
        <div v-for="(c,index) in cart" class="cart-item m-2 text-light text-center" :key="index">
            <span>{{c}}</span>
            <button
                @click="deleteProduct(index)"
                class="btn btn-danger "
            >X</button>
        </div>
    </div>

    <h1>Test for Proweb</h1>
    <label class="d-flex justify-content-center align-items-center">
        <input
            ref="inputRef"
            class="input-group w-50 rounded-pill border-none"
            v-model="search"
        />
    </label>
    <div v-if="modalVisible" class="modal-overlay">
        <div class="modal-box">
            <h5>Add {{selectedProduct.title}}</h5>
            <div class="d-flex justify-content-around">
                <button
                    @click="confirmedAddToCart"
                    class="btn btn-success"
                >yes</button>
                <button
                    @click="closeModal"
                    class="btn btn-danger"
                >no</button>
            </div>

        </div>
    </div>

    <p v-if="loading">Loading...</p>

    <div v-else>
        <div class="row">
            <div
                class="col-sm-12 col-md-6 col-xl-4 p-2"
                v-for="product in filteredProducts"
                :key="product.id"
                @click="openModal(product)"
            >
                <div class="card text-center p-2 bg-secondary">
                    <img :src="product.thumbnail" class="img-fluid">
                    <p class="card-title">{{product.title}}</p>
                    <p class="card-text text-light">{{product.description}}</p>
                    <small>{{product.price}}</small>
                </div>
            </div>
        </div>
    </div>

</div>
</template>

<style scoped>
.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1;
}

.cart-container {
    position: fixed;
    right: 0;
    top: 0;
    width: 300px;
    background: #111;
    padding: 20px;
    z-index: 2;
}
.cart-item{
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #222;
    padding: 8px;
    border-radius: 6px;
}
.modal-box {
    background: white;
    padding: 25px;
    border-radius: 10px;
    text-align: center;
    width: 300px;
}
</style>
