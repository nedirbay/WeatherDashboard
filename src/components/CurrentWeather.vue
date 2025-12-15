<script setup lang="ts">
import { useWeatherStore } from '@/stores/weather'
import WeatherIcon from './WeatherIcon.vue'
import { computed } from 'vue'

const store = useWeatherStore()

const current = computed(() => store.currentWeather)
const city = computed(() => store.currentCity)

// Helper to format date like "Thursday, December 15, 2022"
const formattedDate = computed(() => {
    if (!current.value?.time) return ''
    const date = new Date(current.value.time)
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date)
})

// Helper for time "10:08 AM"
const formattedTime = computed(() => {
    if (!current.value?.time) return ''
    const date = new Date() // Use current machine time as API provides last update time which might be stale visually? 
    // Actually better to use local system time for "real-timeness" unless we process timezone offset.
    // The design shows specific time. Let's use current system time for the "Clock".
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
})
</script>

<template>
    <div v-if="current && city" class="main-stats-panel glass-card">
        <div class="left-col">
            <span class="big-temp">{{ Math.round(current.temperature) }}°c</span>
        </div>
        <div class="center-col">
            <h2 class="city-name">{{ city.name }}</h2>
            <div class="time-box">
                {{ formattedTime }} -
            </div>
            <div class="date-box">
                {{ formattedDate }}
            </div>
        </div>
        <div class="right-col">
            <div class="icon-wrap">
                <WeatherIcon :code="current.weatherCode" :isDay="current.isDay" />
            </div>
            <span class="weather-desc">
                {{ store.currentWeather?.weatherCode === 0 ? 'Clear Sky' : 'Mist' }}
                <!-- Simplified text mapping again -->
            </span>
        </div>
    </div>
</template>

<style scoped>
.main-stats-panel {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 40px;
    background: rgba(30, 58, 138, 0.4);
    /* Semi-transparent dark blue */
    backdrop-filter: blur(10px);
    height: 100%;
    border-radius: 24px;
    /* Ensure radius matches container */
}

.left-col {
    flex: 0 0 auto;
}

.big-temp {
    font-size: 6rem;
    font-weight: 700;
    line-height: 1;
}

.center-col {
    flex: 1;
    padding: 0 30px;
    text-align: left;
}

.city-name {
    font-size: 2.5rem;
    font-weight: 600;
    margin-bottom: 5px;
}

.time-box,
.date-box {
    font-size: 1rem;
    color: #d1d5db;
    /* gray-300 */
}

.right-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.icon-wrap {
    width: 80px;
    height: 80px;
    margin-bottom: 10px;
}

.weather-desc {
    font-size: 1.2rem;
    font-weight: 500;
}
</style>
