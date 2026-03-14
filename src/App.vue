<template>
  <div class="page">
    <section class="hero">
      <div class="overlay">
        <header class="topbar">
          <div class="brand">
            <div class="brandMark">H</div>
            <div>
              <h1>H&M Style Store</h1>
              <p>Moda moderna, minimalista y accesible</p>
            </div>
          </div>

          <div class="favoriteInfo">
            <span>♥ {{ store.favorites.length }} favoritos</span>
          </div>
        </header>

        <div class="heroContent">
          <p class="eyebrow">Nueva colección</p>
          <h2>Descubre prendas con un estilo limpio y actual</h2>
          <p class="heroText">
            Explora productos de moda con búsqueda, filtros, favoritos y ordenamiento dinámico.
          </p>
        </div>
      </div>
    </section>

    <main class="container">
      <section class="toolbar">
        <input
          :value="store.search"
          @input="store.setSearch($event.target.value)"
          class="input"
          placeholder="Buscar prendas, categorías..."
        />

        <select
          :value="store.selectedCategory"
          @change="store.setCategory($event.target.value)"
          class="select"
        >
          <option
            v-for="category in store.categories"
            :key="category"
            :value="category"
          >
            {{ categoryLabel(category) }}
          </option>
        </select>

        <select
          :value="store.sort"
          @change="store.setSort($event.target.value)"
          class="select"
        >
          <option value="featured">Destacados</option>
          <option value="titleAsc">Nombre A–Z</option>
          <option value="titleDesc">Nombre Z–A</option>
          <option value="priceAsc">Precio: menor a mayor</option>
          <option value="priceDesc">Precio: mayor a menor</option>
        </select>

        <label class="checkWrap">
          <input
            type="checkbox"
            :checked="store.showFavoritesOnly"
            @change="store.setShowFavoritesOnly($event.target.checked)"
          />
          Solo favoritos
        </label>

        <button class="btn" @click="store.loadProducts" :disabled="store.loading">
          {{ store.loading ? 'Cargando...' : 'Actualizar' }}
        </button>
      </section>

      <section class="infoBar">
        <span class="pill">{{ store.filteredProducts.length }} productos</span>
        <span class="pill soft">Categoría: {{ categoryLabel(store.selectedCategory) }}</span>
        <span v-if="store.error" class="error">⚠ {{ store.error }}</span>
        <span v-else class="sub">Tip: busca “shirt”, “jacket”, “women”.</span>
      </section>

      <section v-if="store.loading" class="grid">
        <div v-for="n in 8" :key="n" class="skeletonCard"></div>
      </section>

      <section v-else class="grid">
        <GameCard
          v-for="product in store.filteredProducts"
          :key="product.id"
          :product="product"
        />
      </section>

      <section v-if="!store.loading && store.filteredProducts.length === 0" class="empty">
        <h3>No encontramos productos</h3>
        <p>Prueba con otra búsqueda, otra categoría o desactiva el filtro de favoritos.</p>
      </section>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import GameCard from './components/GameCard.vue'
import { useDealsStore } from './stores/deals'

const store = useDealsStore()

onMounted(() => {
  store.loadProducts()
})

function categoryLabel(category) {
  if (category === 'all') return 'Todas'
  if (category === "men's clothing") return 'Hombre'
  if (category === "women's clothing") return 'Mujer'
  if (category === 'jewelery') return 'Accesorios'
  if (category === 'electronics') return 'Lifestyle'
  return category
}
</script>

<style>
*{
  box-sizing:border-box;
}

body{
  margin:0;
  font-family:Arial, Helvetica, sans-serif;
  background:#fafafa;
  color:#111;
}

.page{
  min-height:100vh;
  background:#fafafa;
}

.hero{
  min-height:420px;
  background:
    linear-gradient(rgba(0,0,0,.35), rgba(0,0,0,.35)),
    url('https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1400&q=80');
  background-size:cover;
  background-position:center;
  color:#fff;
}

.overlay{
  min-height:420px;
  padding:28px 24px 50px;
}

.topbar{
  max-width:1200px;
  margin:0 auto;
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:16px;
  flex-wrap:wrap;
}

.brand{
  display:flex;
  align-items:center;
  gap:14px;
}

.brandMark{
  width:52px;
  height:52px;
  border-radius:50%;
  background:#c8102e;
  color:#fff;
  display:grid;
  place-items:center;
  font-weight:900;
  font-size:24px;
}

.brand h1{
  margin:0;
  font-size:34px;
  line-height:1.1;
}

.brand p{
  margin:6px 0 0;
  color:rgba(255,255,255,.88);
}

.favoriteInfo{
  background:rgba(255,255,255,.14);
  padding:10px 14px;
  border-radius:999px;
  backdrop-filter:blur(10px);
  font-weight:700;
}

.heroContent{
  max-width:1200px;
  margin:70px auto 0;
}

.eyebrow{
  margin:0 0 10px;
  text-transform:uppercase;
  letter-spacing:.18em;
  font-size:12px;
  font-weight:800;
  color:#f4d7dc;
}

.heroContent h2{
  margin:0 0 14px;
  max-width:680px;
  font-size:52px;
  line-height:1.05;
}

.heroText{
  margin:0;
  max-width:620px;
  font-size:18px;
  line-height:1.6;
  color:rgba(255,255,255,.92);
}

.container{
  max-width:1200px;
  margin:-34px auto 0;
  padding:0 20px 40px;
}

.toolbar{
  background:#fff;
  border-radius:22px;
  box-shadow:0 12px 30px rgba(0,0,0,.08);
  padding:18px;
  display:grid;
  grid-template-columns: 1.3fr 1fr 1fr auto auto;
  gap:12px;
  margin-bottom:18px;
}

.input,
.select{
  width:100%;
  padding:14px 14px;
  border:1px solid #ddd;
  border-radius:14px;
  background:#fff;
  color:#111;
  font-size:14px;
  outline:none;
}

.input:focus,
.select:focus{
  border-color:#111;
}

.checkWrap{
  display:flex;
  align-items:center;
  gap:8px;
  white-space:nowrap;
  padding:0 8px;
  font-size:14px;
  color:#333;
}

.btn{
  border:none;
  border-radius:14px;
  background:#111;
  color:#fff;
  padding:14px 18px;
  font-weight:700;
  cursor:pointer;
}
.btn:disabled{
  opacity:.6;
  cursor:not-allowed;
}

.infoBar{
  display:flex;
  align-items:center;
  gap:10px;
  flex-wrap:wrap;
  margin:14px 0 22px;
}

.pill{
  background:#111;
  color:#fff;
  padding:8px 12px;
  border-radius:999px;
  font-size:13px;
  font-weight:700;
}

.pill.soft{
  background:#ececec;
  color:#111;
}

.sub{
  color:#666;
  font-size:14px;
}

.error{
  color:#b42318;
  font-size:14px;
  font-weight:700;
}

.grid{
  display:grid;
  grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));
  gap:18px;
}

.skeletonCard{
  height:480px;
  border-radius:20px;
  background:linear-gradient(90deg, #f0f0f0, #f8f8f8, #f0f0f0);
  background-size:200% 100%;
  animation:shimmer 1.2s infinite;
}

@keyframes shimmer{
  0%{ background-position:0% 0; }
  100%{ background-position:200% 0; }
}

.empty{
  margin-top:20px;
  background:#fff;
  border:1px solid #ececec;
  border-radius:18px;
  padding:22px;
  box-shadow:0 8px 24px rgba(0,0,0,.05);
}

.empty h3{
  margin:0 0 8px;
}

.empty p{
  margin:0;
  color:#666;
}

@media (max-width: 980px){
  .toolbar{
    grid-template-columns:1fr 1fr;
  }

  .heroContent h2{
    font-size:40px;
  }
}

@media (max-width: 640px){
  .toolbar{
    grid-template-columns:1fr;
  }

  .brand h1{
    font-size:28px;
  }

  .heroContent{
    margin-top:50px;
  }

  .heroContent h2{
    font-size:32px;
  }

  .heroText{
    font-size:16px;
  }

  .container{
    margin-top:-20px;
  }
}
</style>