<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
    code: number
    isDay?: boolean
}>()

const iconName = computed(() => {
    const c = props.code
    if (c === 0) return props.isDay ? 'sun' : 'moon'
    if (c >= 1 && c <= 3) return props.isDay ? 'cloud-sun' : 'cloud-moon'
    if (c >= 45 && c <= 48) return 'fog'
    if (c >= 51 && c <= 55) return 'drizzle'
    if (c >= 61 && c <= 82) return 'rain'
    if (c >= 71 && c <= 77) return 'snow'
    if (c >= 95) return 'thunder'
    return 'cloud'
})
</script>

<template>
    <div class="weather-icon">
        <!-- Sun -->
        <svg v-if="iconName === 'sun'" viewBox="0 0 64 64" class="icon sun">
            <circle cx="32" cy="32" r="14" fill="orange" />
            <g stroke="orange" stroke-width="4" stroke-linecap="round">
                <line x1="32" y1="4" x2="32" y2="10" />
                <line x1="32" y1="54" x2="32" y2="60" />
                <line x1="4" y1="32" x2="10" y2="32" />
                <line x1="54" y1="32" x2="60" y2="32" />
                <line x1="12.2" y1="12.2" x2="16.4" y2="16.4" />
                <line x1="47.6" y1="47.6" x2="51.8" y2="51.8" />
                <line x1="12.2" y1="51.8" x2="16.4" y2="47.6" />
                <line x1="47.6" y1="16.4" x2="51.8" y2="12.2" />
            </g>
        </svg>

        <!-- Moon -->
        <svg v-else-if="iconName === 'moon'" viewBox="0 0 64 64" class="icon moon">
            <path d="M30 10c0 0 20 5 20 25s-15 25-15 25a22 22 0 1 0-5-50z" fill="lightblue" />
        </svg>

        <!-- Cloud variants -->
        <svg v-else-if="iconName.includes('cloud')" viewBox="0 0 64 64" class="icon cloud">
            <path d="M16 40a12 12 0 1 1 0-24 16 16 0 1 1 32 0 10 10 0 1 1 0 24z" fill="white" stroke="#ccc"
                stroke-width="2" />
        </svg>

        <!-- Rain -->
        <svg v-else-if="iconName === 'rain'" viewBox="0 0 64 64" class="icon rain">
            <path d="M16 36a10 10 0 1 1 0-20 14 14 0 1 1 32 0 10 10 0 1 1 0 20z" fill="gray" />
            <line x1="24" y1="40" x2="20" y2="52" stroke="blue" stroke-width="3" />
            <line x1="32" y1="40" x2="28" y2="52" stroke="blue" stroke-width="3" />
            <line x1="40" y1="40" x2="36" y2="52" stroke="blue" stroke-width="3" />
        </svg>

        <!-- Thunder -->
        <svg v-else-if="iconName === 'thunder'" viewBox="0 0 64 64" class="icon thunder">
            <path d="M16 36a10 10 0 1 1 0-20 14 14 0 1 1 32 0 10 10 0 1 1 0 20z" fill="gray" />
            <polygon points="32,36 24,54 34,54 28,64 42,48 32,48" fill="yellow" />
        </svg>

        <!-- Default -->
        <svg v-else viewBox="0 0 64 64" class="icon default">
            <circle cx="32" cy="32" r="20" fill="#ccc" />
        </svg>
    </div>
</template>

<style scoped>
.weather-icon {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.icon {
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
}

.sun circle {
    animation: pulse 3s infinite;
}

.sun g {
    animation: spin 20s linear infinite;
}

@keyframes spin {
    100% {
        transform: rotate(360deg);
        transform-origin: center;
    }
}

@keyframes pulse {

    0%,
    100% {
        transform: scale(1);
        transform-origin: center;
    }

    50% {
        transform: scale(1.1);
        transform-origin: center;
    }
}
</style>
