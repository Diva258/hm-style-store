<template>
  <article class="card">
    <div class="imageWrap">
      <img :src="product.image" :alt="product.title" class="image" />

      <button class="favBtn" @click="store.toggleFavorite(product.id)">
        {{ isFav ? '♥' : '♡' }}
      </button>
    </div>

    <div class="body">
      <p class="category">{{ formatCategory(product.category) }}</p>
      <h2 class="title" :title="product.title">{{ product.title }}</h2>

      <div class="meta">
        <span class="price">${{ product.price.toFixed(2) }}</span>
        <span class="rating">★ {{ product.rating.rate }}</span>
      </div>

      <p class="desc">
        {{ shortDescription }}
      </p>

      <button class="actionBtn">Ver producto</button>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useDealsStore } from '../stores/deals'

const props = defineProps({
  product: { type: Object, required: true }
})

const store = useDealsStore()

const isFav = computed(() => store.isFavorite(props.product.id))

const shortDescription = computed(() => {
  const text = props.product.description || ''
  return text.length > 90 ? text.slice(0, 90) + '...' : text
})

function formatCategory(category) {
  if (category === "men's clothing") return 'Hombre'
  if (category === "women's clothing") return 'Mujer'
  if (category === 'jewelery') return 'Accesorios'
  if (category === 'electronics') return 'Lifestyle'
  return category
}
</script>

<style scoped>
.card{
  background:#fff;
  border-radius:20px;
  overflow:hidden;
  box-shadow:0 10px 30px rgba(0,0,0,.08);
  transition:transform .2s ease, box-shadow .2s ease;
  border:1px solid #f0f0f0;
}
.card:hover{
  transform:translateY(-6px);
  box-shadow:0 18px 40px rgba(0,0,0,.12);
}

.imageWrap{
  position:relative;
  height:320px;
  background:#f7f7f7;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:20px;
}
.image{
  max-width:100%;
  max-height:100%;
  object-fit:contain;
}

.favBtn{
  position:absolute;
  top:14px;
  right:14px;
  width:42px;
  height:42px;
  border:none;
  border-radius:50%;
  background:rgba(255,255,255,.95);
  box-shadow:0 6px 16px rgba(0,0,0,.12);
  font-size:20px;
  cursor:pointer;
  color:#111;
  transition:transform .15s ease;
}
.favBtn:hover{
  transform:scale(1.06);
}

.body{
  padding:18px;
}

.category{
  margin:0 0 8px;
  font-size:12px;
  text-transform:uppercase;
  letter-spacing:.12em;
  color:#888;
  font-weight:700;
}

.title{
  margin:0 0 10px;
  font-size:18px;
  line-height:1.3;
  color:#111;
  min-height:46px;
}

.meta{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:12px;
}

.price{
  font-size:20px;
  font-weight:800;
  color:#111;
}

.rating{
  font-size:14px;
  color:#666;
}

.desc{
  margin:0 0 14px;
  color:#666;
  line-height:1.5;
  font-size:14px;
  min-height:42px;
}

.actionBtn{
  width:100%;
  border:none;
  border-radius:14px;
  background:#111;
  color:#fff;
  padding:12px 14px;
  font-weight:700;
  cursor:pointer;
  transition:opacity .15s ease;
}
.actionBtn:hover{
  opacity:.9;
}
</style>