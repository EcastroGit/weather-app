import React from "react";
import { FaSun } from "react-icons/fa6";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import SearchBox from "./SearchBox";

type props = {}

export default function Navbar ({}: props){
    return(
        <nav className="shadow-sm sticky top-0 left-0 z-50 bg-white">
            
            <div className="h-[80px] w-full flex justify-between intems-center max-w-7x1 px-3 mx-auto">
                <div className="flex items-center justify-center gap-2">
                    <h2 className="text-gray-500 text-3xl">
                        Weather
                    </h2>
                    <FaSun className="text-3xl mt-1 text-yellow-300"/>
                </div>
                <section className="flex gap-2 items-center">
                    <FaLocationCrosshairs className="text-2xl text-gray400 hover:opacity-80 cursor-pointer" />
                    <IoLocationOutline className="text-3xl" />
                <p className="text-slate-900/80 text-sm"> Colombia </p>
                <div>
                    <SearchBox value={""} onChange={undefined} onSubmit={undefined} />
                </div>
                </section>
            </div>
            Navbar
        </nav>
    )
}

