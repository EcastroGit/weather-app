"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import Navbar from "@/components/Navbar"

interface ForecastResponse {
  list: ForecastItem[]
  city: {
    name: string
    country: string
  }
}

interface ForecastItem {
  dt: number
  dt_txt: string
  main: {
    temp: number
    humidity: number
  }
  weather: {
    description: string
    icon: string
  }[]
}

const groupByDay = (list: ForecastItem[]) => {
  return list.reduce<Record<string, ForecastItem[]>>((acc, item) => {
    const date = item.dt_txt.split(" ")[0]
    if (!acc[date]) acc[date] = []
    acc[date].push(item)
    return acc
  }, {})
}

export default function Home() {
  const [city, setCity] = useState("Medellin")

  const { data, isPending, error } = useQuery<ForecastResponse>({
    queryKey: ["forecast", city],
    queryFn: async () => {
      const res = await axios.get(
        "https://api.openweathermap.org/data/2.5/forecast",
        {
          params: {
            q: city,
            units: "metric",
            lang: "es",
            appid: process.env.NEXT_PUBLIC_WEATHER_KEY,
          },
        }
      )
      return res.data
    },
    enabled: !!city,
    staleTime: 1000 * 60 * 5,
  })

  if (isPending) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (error || !data) {
    return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2>Error loading weather 🌧️</h2>
      <button
        onClick={() => setCity("Medellin")}
        className="px-5 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition"
      >
        Volver al inicio
      </button>
    </div>)
  }

  const groupedForecast = groupByDay(data.list)

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onSearch={setCity} />

      <main className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-8 text-black">
        <h1 className="text-3xl font-bold">
          Pronóstico por hora – {data.city.name}
        </h1>

        {Object.entries(groupedForecast).map(([date, items]) => {
          const dayLabel = new Date(date).toLocaleDateString("es-ES", {
            weekday: "long",
            day: "numeric",
            month: "short",
          })

          return (
            <section key={date} className="bg-white rounded-xl shadow p-5">
              <h2 className="text-xl font-semibold capitalize mb-4">
                {dayLabel}
              </h2>

              <div className="flex gap-4 overflow-x-auto">
                {items.map(hour => {
                  const hourDate = new Date(hour.dt_txt)
                  const hourLabel = hourDate.toLocaleTimeString("es-ES", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })

                  const hourOfDay = hourDate.getHours()
                  const iconBase = hour.weather[0].icon.slice(0, 2)
                  const isDayTime = hourOfDay >= 6 && hourOfDay < 18
                  const iconToUse = `${iconBase}${isDayTime ? "d" : "n"}`

                  return (
                    <div
                      key={hour.dt}
                      className="min-w-[120px] bg-gray-50 rounded-lg p-3 flex flex-col items-center gap-2 shadow-sm"
                    >
                      <p className="text-sm font-medium">{hourLabel}</p>

                      <img
                        src={`https://openweathermap.org/img/wn/${iconToUse}@2x.png`}
                        alt="weather icon"
                        className="w-12 h-12"
                      />

                      <p className="text-lg font-semibold">
                        {Math.round(hour.main.temp)}°C
                      </p>

                      <p className="text-xs text-gray-500 capitalize text-center">
                        {hour.weather[0].description}
                      </p>

                      <p className="text-xs text-gray-400">
                        💧 {hour.main.humidity}%
                      </p>
                    </div>
                  )
                })}
              </div>
            </section>
          )
        })}
      </main>
    </div>
  )
}
