import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiPost } from '../services/api.js'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  async function onSubmit(e){
    e.preventDefault()
    try {
      const res = await apiPost('auth/register', { name, email, password })
      localStorage.setItem('token', res.Token)
      localStorage.setItem('user', JSON.stringify(res.User))
      window.location.href = '/dashboard'
    } catch(err){
      setError(err.message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A] text-white">
      <form onSubmit={onSubmit} className="glass-card p-6 w-full max-w-md">
        <h2 className="text-2xl mb-4">Registro</h2>
        {error && <div className="mb-2 text-red-400">{error}</div>}
        <div className="mb-3">
          <label className="block text-sm mb-1">Nombre</label>
          <input className="w-full p-2 rounded bg-black bg-opacity-50" value={name} onChange={e=>setName(e.target.value)} required/>
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">Email</label>
          <input className="w-full p-2 rounded bg-black bg-opacity-50" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">Password</label>
          <input className="w-full p-2 rounded bg-black bg-opacity-50" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        </div>
        <button className="w-full bg-[#3B82F6] text-white py-2 rounded" type="submit">Registrarse</button>
        <div className="mt-4 text-center text-sm text-gray-300">
          ¿Ya tienes cuenta? <Link to="/login" className="text-[#3B82F6] hover:underline font-semibold">Inicia Sesión</Link>
        </div>
      </form>
    </div>
  )
}
