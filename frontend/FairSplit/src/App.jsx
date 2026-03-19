import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function App(){
  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <header className="p-4 bg-glass backdrop-blur-lg border-b border-border">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-semibold">FairSplit</h1>
          <nav>
            <Link className="mx-2" to="/">Dashboard</Link>
          </nav>
        </div>
      </header>
      <main className="p-4 container mx-auto">
        <Outlet />
      </main>
    </div>
  )
}
