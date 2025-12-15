<script setup lang="ts">
import { ref, watch } from 'vue'
import { useWeatherStore, type City } from '@/stores/weather'

const store = useWeatherStore()
const query = ref('')
const timeout = ref<number | null>(null)
const isOpen = ref(false)

function onInput () {
    if (timeout.value) clearTimeout(timeout.value)
    timeout.value = setTimeout(() => {
        store.searchCity(query.value)
        isOpen.value = true
    }, 400)
}

function selectCity (city: City) {
    store.fetchWeather(city)
    query.value = '' // Clear after selection for cleaner look
    isOpen.value = false
    store.searchResults = []
}
</script>

<template>
    <div class="search-wrapper">
        <div class="search-bar glass-panel" :class="{ 'has-results': isOpen && store.searchResults.length > 0 }">
            <div class="icon-box">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5"
                    stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
            </div>
            <input v-model="query" @input="onInput" placeholder="Search City..." type="text" />
            <div v-if="store.loading" class="loader-mini"></div>
        </div>

        <transition name="fade">
            <div v-if="isOpen && store.searchResults.length > 0" class="results-dropdown glass-panel">
                <ul>
                    <li v-for="city in store.searchResults" :key="city.id" @click="selectCity(city)">
                        <div class="city-main">
                            <span class="name">{{ city.name }}</span>
                            <span class="flag" v-if="city.country">🏳️</span>
                            <!-- Placeholder for flag if we had it, simplified for now -->
                        </div>
                        <span class="sub-info">{{ city.admin1 ? city.admin1 + ', ' : '' }}{{ city.country }}</span>
                    </li>
                </ul>
            </div>
        </transition>
    </div>
</template>

<style scoped>
.search-wrapper {
    position: relative;
    width: 100%;
    max-width: 420px;
    margin: 0 auto;
    z-index: 50;
}

.search-bar {
    display: flex;
    align-items: center;
    padding: 8px 16px;
    height: 56px;
    border-radius: 28px;
    background: var(--glass-bg);
    transition: all 0.3s ease;
}

.search-bar:focus-within {
    transform: scale(1.02);
    background: rgba(255, 255, 255, 0.9);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.dark .search-bar:focus-within {
    background: rgba(40, 48, 60, 0.95);
}

.icon-box {
    color: var(--text-muted);
    margin-right: 12px;
    display: flex;
}

input {
    flex: 1;
    background: transparent;
    border: none;
    font-size: 1.1rem;
    color: var(--text-main);
    height: 100%;
}

input::placeholder {
    color: var(--text-muted);
    font-weight: 500;
}

.results-dropdown {
    position: absolute;
    top: 70px;
    left: 0;
    width: 100%;
    max-height: 320px;
    overflow-y: auto;
    padding: 8px;
    border-radius: 20px;
    animation: slideDown 0.2s ease-out;
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

li {
    padding: 12px 16px;
    border-radius: 12px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    transition: background 0.2s;
    margin-bottom: 4px;
}

li:hover {
    background: rgba(125, 125, 125, 0.1);
}

.city-main {
    display: flex;
    justify-content: space-between;
    font-weight: 700;
    font-size: 1rem;
    color: var(--text-main);
}

.sub-info {
    font-size: 0.8rem;
    color: var(--text-muted);
    margin-top: 2px;
}

/* Mini Loader */
.loader-mini {
    width: 16px;
    height: 16px;
    border: 2px solid var(--text-muted);
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

/* Transition check */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
