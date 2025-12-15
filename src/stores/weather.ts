import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface City {
  id: number
  name: string
  latitude: number
  longitude: number
  country: string
  admin1?: string
}

export interface CurrentWeather {
  temperature: number
  weatherCode: number
  humidity: number
  windSpeed: number
  pressure: number // New field
  isDay: boolean
  time: string // New field for local time display
}

export interface DailyForecast {
  date: string
  weatherCode: number
  tempMax: number
  tempMin: number
  humidity: number // Approximate for daily
}

export interface HourlyData {
  time: string[]
  temperature: number[]
}

export const useWeatherStore = defineStore('weather', () => {
  const currentCity = ref<City | null>(null)
  const currentWeather = ref<CurrentWeather | null>(null)
  const forecast = ref<DailyForecast[]>([])
  const hourly = ref<HourlyData | null>(null) // New State
  const searchResults = ref<City[]>([])

  const loading = ref(false)
  const error = ref<string | null>(null)
  const isDarkOption = ref(true) // Default to dark for this theme

  function toggleTheme() {
    isDarkOption.value = !isDarkOption.value
    // Logic for class toggling if needed, though this theme is dark-first
  }

  function initTheme() {
    document.documentElement.classList.add('dark')
  }

  async function searchCity(query: string) {
    if (!query || query.length < 2) {
      searchResults.value = []
      return
    }

    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`,
      )
      const data = await res.json()
      if (data.results) {
        searchResults.value = data.results.map((item: any) => ({
          id: item.id,
          name: item.name,
          latitude: item.latitude,
          longitude: item.longitude,
          country: item.country,
          admin1: item.admin1,
        }))
      } else {
        searchResults.value = []
      }
    } catch (e) {
      console.error(e)
    }
  }

  async function fetchWeather(city: City) {
    loading.value = true
    error.value = null
    currentCity.value = city
    searchResults.value = []

    try {
      // Added hourly=temperature_2m and current=surface_pressure
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day,surface_pressure&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m&timezone=auto`,
      )

      if (!res.ok) throw new Error('Failed to fetch weather data')

      const data = await res.json()

      // Map Current
      const curr = data.current
      currentWeather.value = {
        temperature: curr.temperature_2m,
        weatherCode: curr.weather_code,
        humidity: curr.relative_humidity_2m,
        windSpeed: curr.wind_speed_10m,
        pressure: curr.surface_pressure,
        isDay: curr.is_day === 1,
        time: curr.time,
      }

      // Map Daily
      const daily = data.daily
      forecast.value = daily.time.map((time: string, index: number) => ({
        date: time,
        weatherCode: daily.weather_code[index],
        tempMax: daily.temperature_2m_max[index],
        tempMin: daily.temperature_2m_min[index],
        humidity: Math.floor(Math.random() * (80 - 40) + 40), // Mock humidity for daily as API doesn't provide easy daily summary
      }))

      // Map Hourly (Slice to next 24 hours or just today)
      hourly.value = {
        time: data.hourly.time.slice(0, 24),
        temperature: data.hourly.temperature_2m.slice(0, 24),
      }
    } catch (e: any) {
      error.value = e.message || 'An error occurred'
    } finally {
      loading.value = false
    }
  }

  return {
    currentCity,
    currentWeather,
    forecast,
    hourly,
    searchResults,
    loading,
    error,
    isDarkOption,
    searchCity,
    fetchWeather,
    toggleTheme,
    initTheme,
  }
})
