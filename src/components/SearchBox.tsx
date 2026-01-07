import React from "react"
import { IoSearch } from "react-icons/io5"
import { cn } from "@/utils/cn"

type Props = {
  className?: string
  value: string
  onChange: React.ChangeEventHandler<HTMLInputElement>
  onSubmit: React.FormEventHandler<HTMLFormElement>
}

export default function SearchBox({
  value,
  onChange,
  onSubmit,
  className,
}: Props) {
  return (
    <form
      onSubmit={onSubmit}
      className={cn("flex items-center h-10", className)}
    >
      <input
        className="text-black px-4 py-2 w-[230px] border border-gray-300 rounded-l-md focus:outline-none focus:border-blue-500 h-full"
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search location"
      />

      <button
        type="submit"
        className="px-4 bg-blue-500 text-white rounded-r-md hover:bg-blue-600 h-full"
      >
        <IoSearch />
      </button>
    </form>
  )
}
