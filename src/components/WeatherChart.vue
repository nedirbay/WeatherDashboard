<script setup lang="ts">
import { computed } from 'vue'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
} from 'chart.js'
import { Line } from 'vue-chartjs'
import { useWeatherStore } from '@/stores/weather'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
)

const store = useWeatherStore()

const chartData = computed(() => {
    const hourly = store.hourly
    if (!hourly) return { labels: [], datasets: [] }

    // Format labels to show HH:MM
    const labels = hourly.time.map(t => {
        const date = new Date(t)
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    })

    // Take mostly every 3rd hour for cleaner chart if too dense, 
    // but simpler to show all 24h or a subset. 
    // The design shows "00:00, 03:00, ..." so step approach is good.

    return {
        labels,
        datasets: [
            {
                label: 'Temperature (°C)',
                backgroundColor: (context: any) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.5)'); // Blue
                    gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)');
                    return gradient;
                },
                borderColor: '#3b82f6',
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#3b82f6',
                pointRadius: 3,
                pointHoverRadius: 5,
                fill: true,
                tension: 0.4, // Smooth curve
                data: hourly.temperature
            }
        ]
    }
})

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false },
        tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(0,0,0,0.7)',
            titleColor: '#fff',
            bodyColor: '#fff'
        }
    },
    scales: {
        x: {
            grid: { display: false, drawBorder: false },
            ticks: {
                color: '#9ca3af',
                maxTicksLimit: 8, // Show roughly 3-hour intervals like the design
                maxRotation: 0
            },
            border: { display: false }
        },
        y: {
            display: false, // Hidden Y axis like design
            grid: { display: false },
            border: { display: false }
        }
    },
    elements: {
        line: { borderWidth: 2 }
    }
}
</script>

<template>
    <div class="chart-container">
        <Line v-if="store.hourly" :data="chartData" :options="chartOptions" />
    </div>
</template>

<style scoped>
.chart-container {
    width: 100%;
    height: 100%;
    min-height: 200px;
}
</style>
