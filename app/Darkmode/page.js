"use client"
import { useState } from "react"

const Page = () => {
  const [darkMode, setDarkMode] = useState(false)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-300 ${darkMode ? "bg-zinc-900 text-white" : "bg-slate-50 text-zinc-950"}`}>
      <h1 >
        {darkMode ? "Dark Mode" : "Light Mode"}
      </h1>
      
      <button 
        onClick={toggleDarkMode}
        className={`px-6 py-3 rounded-full font-medium shadow-md transition-all duration-200 active:scale-95 ${darkMode ? "bg-amber-400 text-zinc-950 hover:bg-amber-300" : "bg-indigo-600 text-white hover:bg-indigo-700"}` 
        }
      >
        Switch to {darkMode ? "Light" : "Dark"}
      </button>
    </div>
  )
}

export default Page
