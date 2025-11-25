<template>
 <div v-for="p in products" :key="p.id" class="card">
 <img :src="img(p.image_key)" :alt="p.name" width="240" />
 <h3>{{ p.name }}</h3>
 </div>
</template>
<script setup>
import { publicImageUrl } from '../lib/storageUrl'
function img(key) {
 return publicImageUrl(key) // вернёт коротко и красиво
}
// пример данных (обычно придут из БД)
const products = [
    { id: 1, name: 'Мышь', image_key: 'products/mouse_m.png' }, 
    { id: 2, name: 'Клавиатура', image_key: 'products/mouse_p.png' },
    { id: 3, name: 'Наушники', image_key: 'products/headphones.png' },
]
</script>
