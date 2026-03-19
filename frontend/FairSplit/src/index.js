import { createRoot } from 'react-dom/client'
import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import App from './App'
import Dashboard from './pages/Dashboard'

const Root = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App/>}>
        <Route index element={<Dashboard/>} />
      </Route>
    </Routes>
  </BrowserRouter>
)

createRoot(document.getElementById('root')).render(<Root />)
