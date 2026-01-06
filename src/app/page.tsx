"use client"

import Image from "next/image";
import Navbar from "../components/Navbar";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// OpenWeather Current Weather API response

export interface OpenWeatherResponse {
  coord: Coord;
  weather: Weather[];
  base: string;
  main: Main;
  visibility: number;
  wind: Wind;
  clouds: Clouds;
  dt: number;
  sys: Sys;
  timezone: number;
  id: number;
  name: string;
  cod: number;
}

export interface Coord {
  lon: number;
  lat: number;
}

export interface Weather {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface Main {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
  sea_level?: number;
  grnd_level?: number;
}

export interface Wind {
  speed: number;
  deg: number;
  gust?: number;
}

export interface Clouds {
  all: number;
}

export interface Sys {
  type?: number;
  id?: number;
  country: string;
  sunrise: number;
  sunset: number;
}

export default function Home() {
  const { isPending, error, data } = useQuery({
    queryKey: ['weather', 'Bogota'],
    queryFn: async () => {
      const response = await axios.get(
        'https://api.openweathermap.org/data/2.5/weather',
        {
          params: {
            q: 'Bogota',
            appid: process.env.NEXT_PUBLIC_WEATHER_KEY,
          },
        }
      )
      return response.data
    },
  })

  console.log("weather data", data);

  if (isPending) return (
  <div className="flex items-center min-h-screen justify-center">
    Loading...
  </div>);
  if (error) return (
  <div className="flex items-center min-h-screen justify-center">
    Error loading weather 🌧️
  </div>)

  return (
    <div className="flex flex-col gap-4 bg-gray-100 min-h-screen">
      <Navbar />
      <pre className="text-xs">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  )
}

