"use client"

import React, { useState } from "react"
import { FaSun, FaLocationCrosshairs } from "react-icons/fa6"
import { IoLocationOutline } from "react-icons/io5"
import SearchBox from "./SearchBox"

type NavbarProps = {
  onSearch: (city: string) => void
}

export default function Navbar({ onSearch }: NavbarProps) {
  const [search, setSearch] = useState("")

  return (
    <nav className="shadow-sm sticky top-0 left-0 z-50 bg-white">
      <div className="h-[80px] max-w-7xl mx-auto px-3 flex justify-between items-center">

        <div className="flex items-center gap-2">
          <h2 className="text-gray-500 text-3xl">Weather</h2>
          <FaSun className="text-3xl text-yellow-300" />
        </div>

        <section className="flex gap-2 items-center">
          <FaLocationCrosshairs className="text-2xl text-gray-400 cursor-pointer" />

          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onSubmit={(e) => {
              e.preventDefault()
              if (!search.trim()) return
              onSearch(search.trim())
            }}
          />
        </section>
      </div>
    </nav>
  )
}
