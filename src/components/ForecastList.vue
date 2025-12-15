<script setup lang="ts">
import { useWeatherStore } from '@/stores/weather'
import WeatherIcon from './WeatherIcon.vue'

const store = useWeatherStore()

function getDayLabel (index: number, dateStr: string) {
    if (index === 0) return 'Today'

    // Format "Dec 16"
    const date = new Date(dateStr)
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date)
}
</script>

<template>
    <div v-if="store.forecast.length" class="mini-forecast-row">
        <!-- Limit to 3 items as per design -->
        <div v-for="(day, index) in store.forecast.slice(0, 3)" :key="day.date" class="mini-card glass-card">
            <span class="day-title">{{ getDayLabel(index, day.date) }}</span>
            <div class="icon-sm">
                <WeatherIcon :code="day.weatherCode" :isDay="true" />
            </div>
            <div class="humid-text">
                Humidity
            </div>
            <div class="humid-val">
                {{ day.humidity }}%
            </div>
        </div>
    </div>
</template>

<style scoped>
.mini-forecast-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    height: 100%;
}

.mini-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 15px;
    background-color: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 20px;
    backdrop-filter: blur(10px);
}

.day-title {
    font-weight: 700;
    margin-bottom: 10px;
    font-size: 0.95rem;
}

.icon-sm {
    width: 40px;
    height: 40px;
    margin-bottom: 8px;
}

.humid-text {
    font-size: 0.8rem;
    opacity: 0.7;
}

.humid-val {
    font-size: 1rem;
    font-weight: 600;
}
</style>
