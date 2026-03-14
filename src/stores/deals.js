import { defineStore } from 'pinia'

export const useDealsStore = defineStore('deals', {
  state: () => ({
    products: [],
    search: localStorage.getItem('search') || '',
    sort: localStorage.getItem('sort') || 'featured',
    selectedCategory: localStorage.getItem('selectedCategory') || 'all',
    showFavoritesOnly: JSON.parse(localStorage.getItem('showFavoritesOnly')) || false,
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    loading: false,
    error: ''
  }),

  getters: {
    categories(state) {
      const unique = [...new Set(state.products.map(p => p.category))]
      return ['all', ...unique]
    },

    filteredProducts(state) {
      const q = state.search.trim().toLowerCase()

      let list = state.products.filter(p => {
        const matchesSearch =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)

        const matchesCategory =
          state.selectedCategory === 'all' || p.category === state.selectedCategory

        const matchesFavorites =
          !state.showFavoritesOnly || state.favorites.includes(p.id)

        return matchesSearch && matchesCategory && matchesFavorites
      })

      switch (state.sort) {
        case 'titleAsc':
          list.sort((a, b) => a.title.localeCompare(b.title))
          break
        case 'titleDesc':
          list.sort((a, b) => b.title.localeCompare(a.title))
          break
        case 'priceAsc':
          list.sort((a, b) => a.price - b.price)
          break
        case 'priceDesc':
          list.sort((a, b) => b.price - a.price)
          break
        case 'featured':
        default:
          list.sort((a, b) => b.rating.rate - a.rating.rate)
      }

      return list
    }
  },

  actions: {
    async loadProducts() {
      this.loading = true
      this.error = ''

      try {
        const url = 'https://fakestoreapi.com/products'
        const res = await fetch(url)

        if (!res.ok) {
          throw new Error('No se pudo cargar la API')
        }

        const data = await res.json()

        this.products = data.map(p => ({
          id: p.id,
          title: p.title,
          price: Number(p.price),
          image: p.image,
          category: p.category,
          description: p.description,
          rating: p.rating || { rate: 0, count: 0 }
        }))
      } catch (e) {
        this.error = 'Error al cargar los productos. Intenta de nuevo.'
        console.error(e)
      } finally {
        this.loading = false
      }
    },

    toggleFavorite(productId) {
      const index = this.favorites.indexOf(productId)

      if (index >= 0) {
        this.favorites.splice(index, 1)
      } else {
        this.favorites.push(productId)
      }

      localStorage.setItem('favorites', JSON.stringify(this.favorites))
    },

    isFavorite(productId) {
      return this.favorites.includes(productId)
    },

    setSearch(value) {
      this.search = value
      localStorage.setItem('search', value)
    },

    setSort(value) {
      this.sort = value
      localStorage.setItem('sort', value)
    },

    setCategory(value) {
      this.selectedCategory = value
      localStorage.setItem('selectedCategory', value)
    },

    setShowFavoritesOnly(value) {
      this.showFavoritesOnly = value
      localStorage.setItem('showFavoritesOnly', JSON.stringify(value))
    }
  }
})