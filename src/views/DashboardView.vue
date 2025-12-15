<script setup lang="ts">
import { onMounted } from 'vue'
import { useWeatherStore } from '@/stores/weather'
import CitySearch from '@/components/CitySearch.vue'
import CurrentWeather from '@/components/CurrentWeather.vue'
import ForecastList from '@/components/ForecastList.vue'
import WeatherChart from '@/components/WeatherChart.vue'

const store = useWeatherStore()

onMounted(() => {
    store.initTheme()
    if (!store.currentCity) {
        store.fetchWeather({
            id: 2643743,
            name: 'London',
            latitude: 51.5085,
            longitude: -0.1257,
            country: 'United Kingdom',
        })
    }
})
</script>

<template>
    <div class="dashboard container">
        <!-- Header -->
        <header class="top-nav">
            <div class="brand">
                <span class="cloud-logo">☁️</span> skyWatch
            </div>

            <div class="search-area">
                <CitySearch />
            </div>

            <div class="actions">
                <button class="icon-btn">🌑</button> <!-- Theme toggle placeholder -->
            </div>
        </header>

        <div v-if="store.loading" class="loader-cont">
            Loading...
        </div>

        <!-- Main Grid -->
        <div v-else class="bento-grid">

            <!-- Top Left: Current Weather Details -->
            <div class="hero-cell glass-card-cont">
                <CurrentWeather />
            </div>

            <!-- Top Right: Chart -->
            <div class="chart-cell glass-card-cont">
                <WeatherChart />
            </div>

            <!-- Bottom Row -->
            <div class="bottom-stats-row">

                <!-- Forecast Cards (3) -->
                <div class="forecast-subgrid">
                    <ForecastList />
                </div>

                <!-- Extra Stats: Pressure & Wind -->
                <div class="stats-bars">
                    <div class="stat-bar glass-card-cont">
                        <span class="icon">🧭</span>
                        <span class="label">Pressure</span>
                        <span class="val">{{ store.currentWeather?.pressure }} mb</span>
                    </div>
                    <div class="stat-bar glass-card-cont">
                        <span class="icon">🍃</span>
                        <span class="label">Wind</span>
                        <span class="val">{{ store.currentWeather?.windSpeed }} mph</span>
                    </div>
                </div>
            </div>

            <!-- Footer -->
            <footer class="legal">
                Designed and Built by <strong>Antigravity</strong> with Vue 3, Chart.js, Open-Meteo API.
            </footer>
        </div>
    </div>
</template>

<style scoped>
.dashboard {
    padding-bottom: 40px;
}

.top-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30px 0;
}

.brand {
    font-size: 1.5rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 10px;
}

.search-area {
    flex: 0 0 400px;
    /* Fixed width for search center */
}

.bento-grid {
    display: grid;
    grid-template-columns: 45% 53%;
    /* Left / Right split */
    gap: 2%;
    /* Gap */
    grid-template-rows: auto auto;
}

/* Glass Container Helper */
.glass-card-cont {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 24px;
    overflow: hidden;
    backdrop-filter: blur(12px);
}

.hero-cell {
    grid-column: 1 / 2;
    height: 320px;
    margin-bottom: 30px;
}

.chart-cell {
    grid-column: 2 / 3;
    height: 320px;
    /* Match height */
    margin-bottom: 30px;
    padding: 20px;
    position: relative;
}

.bottom-stats-row {
    grid-column: 1 / -1;
    /* Span full width effectively, but we layout inside */
    display: flex;
    justify-content: space-between;
    gap: 20px;
}

.forecast-subgrid {
    flex: 0 0 55%;
    /* Take up left half ish */
}

.stats-bars {
    flex: 1;
    display: flex;
    gap: 20px;
}

.stat-bar {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px;
    font-weight: 500;
}

.stat-bar .val {
    font-size: 1.2rem;
    font-weight: 700;
    margin-top: 5px;
}

.legal {
    grid-column: 1/-1;
    text-align: right;
    font-size: 0.8rem;
    opacity: 0.6;
    margin-top: 20px;
}

@media (max-width: 1024px) {
    .bento-grid {
        display: flex;
        flex-direction: column;
    }

    .hero-cell,
    .chart-cell {
        width: 100%;
        margin-bottom: 20px;
    }

    .bottom-stats-row {
        flex-direction: column;
    }

    .search-area {
        flex: 1;
        margin: 0 20px;
    }
}
</style>
