'use client'
import React, { useState } from 'react'

const Page = () => {
  const [valueHolder, setvalueHolder] = useState([])
  const [inputValue, setinputValue] = useState('')

  // Derived State Metrics for Analytics
  const totalTasks = valueHolder.length
  const completedTasks = valueHolder.filter(item => item.checked).length
  const pendingTasks = totalTasks - completedTasks
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const handleInputValue = (a) => {
    setinputValue(a.target.value)
  }

  const add = () => {
    if (inputValue.trim() === '') return
    const newTodo = { id: Date.now(), value: inputValue, checked: false }
    setvalueHolder([...valueHolder, newTodo])
    setinputValue('')
  }

  const isDone = (idToToggle) => {
    const updatedList = valueHolder.map((a) => {
      if (a.id === idToToggle) {
        return { ...a, checked: !a.checked }
      }
      return a
    })
    setvalueHolder(updatedList)
  }

  const dele = (idToDelete) => {
    const updatedList = valueHolder.filter((i) => i.id !== idToDelete)
    setvalueHolder(updatedList)
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 sm:p-6 text-slate-100 font-sans antialiased">
      
      {/* Main Glassmorphic Wrapper */}
      <div className="w-full max-w-lg bg-slate-800/60 border border-slate-700/50 rounded-3xl shadow-2xl backdrop-blur-xl p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            Workspace Hub
          </h1>
          <p className="text-slate-400 text-sm mt-1">Track and measure your day-to-day production.</p>
        </div>

        {/* --- ANALYTICS DASHBOARD PANEL --- */}
        <div className="grid grid-cols-3 gap-3 bg-slate-900/50 p-4 rounded-2xl border border-slate-700/30">
          <div className="text-center">
            <span className="block text-xs font-semibold tracking-wider uppercase text-blue-400">Total</span>
            <span className="text-2xl font-bold text-white mt-1 block">{totalTasks}</span>
          </div>
          <div className="text-center border-x border-slate-700/40">
            <span className="block text-xs font-semibold tracking-wider uppercase text-emerald-400">Done</span>
            <span className="text-2xl font-bold text-white mt-1 block">{completedTasks}</span>
          </div>
          <div className="text-center">
            <span className="block text-xs font-semibold tracking-wider uppercase text-amber-400">Pending</span>
            <span className="text-2xl font-bold text-white mt-1 block">{pendingTasks}</span>
          </div>
        </div>

        {/* PROGRESS GRAPHIC BAR */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-slate-400">
            <span>Project Completion Rate</span>
            <span className="text-indigo-400 font-semibold">{completionRate}%</span>
          </div>
          <div className="w-full bg-slate-700/50 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* INPUT SUBMISSION REGION */}
        <div className="flex gap-2">
          <input 
            placeholder="What is your next focal milestone?" 
            onChange={handleInputValue} 
            value={inputValue}
            onKeyDown={(e) => e.key === 'Enter' && add()}
            className="flex-1 min-w-0 px-4 py-3 bg-slate-900/40 border border-slate-700 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
          />
          <button 
            onClick={add}
            className="px-4 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-medium rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center shrink-0"
            aria-label="Add project task"
          >
            <svg xmlns="http://w3.org" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {/* TO-DO ACTIONS CONTAINER */}
        <div className="space-y-2.5 max-h-[35vh] overflow-y-auto pr-1 custom-scrollbar">
          {valueHolder.length === 0 ? (
            <div className="text-center py-10 border border-dashed border-slate-700/60 rounded-2xl bg-slate-900/20">
              <p className="text-slate-500 text-sm">Your backlog is clean. Excellent work.</p>
            </div>
          ) : (
            valueHolder.map((item) => (
              <div 
                key={item.id} 
                className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 ${
                  item.checked 
                    ? 'bg-emerald-950/20 border-emerald-500/30 shadow-inner' 
                    : 'bg-slate-900/40 border-slate-700/60 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  {/* Status Indicator Dot */}
                  <span className={`w-2 h-2 rounded-full shrink-0 ${item.checked ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  
                  <span 
                    className={`text-sm font-medium truncate transition-all duration-300 ${
                      item.checked ? 'text-slate-500 line-through' : 'text-slate-200'
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
                
                {/* Actions */}
                <div className="flex items-center gap-2 ml-3 shrink-0">
                  <button 
                    onClick={() => isDone(item.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      item.checked 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20' 
                        : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {item.checked ? 'Reopen' : 'Complete'}
                  </button>
                  <button 
                    onClick={() => dele(item.id)}
                    className="p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/10 hover:bg-red-500/20 transition-colors"
                    aria-label="Delete milestone"
                  >
                    <svg xmlns="http://w3.org" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default Page
