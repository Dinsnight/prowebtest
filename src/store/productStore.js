import {defineStore} from "pinia";
import {computed, reactive} from "vue";
import axios from "axios";

export const useProductStore = defineStore('prodict',()=>{
    const state = reactive({
        products:[],
        loading:false,
        search:'',
    })
    const getProduct =  async () =>{
        state.loading = true
        try {
            await new Promise(resolve => setTimeout(resolve,2000))
            let response = await axios.get('https://dummyjson.com/products')
            state.products = response.data.products;
        }catch (e) {
            console.log('error:' + e);
        }finally {
            console.log("FINIS")
            state.loading = false;
        }
    }

    const filteredProducts = computed(()=>{
        if (!state.search) return state.products

        return  state.products.filter((product)=>
            product.title.toLowerCase().includes(state.search.toLowerCase())
        )
    })

    return{
        state,
        getProduct,
        filteredProducts
    }
})