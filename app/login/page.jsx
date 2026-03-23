"use client"
import React, { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

const LoginPage = () => {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axios.post('/api/auth', { password })
      if (res.data.success) {
        router.push('/admin')
      }
    } catch {
      toast.error('Contraseña incorrecta')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">

      {/* LADO IZQUIERDO — imagen */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80"
          alt="workspace"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay oscuro */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Contenido sobre la imagen */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <span className="font-serif text-2xl font-bold text-white">
            DIGI<span className="text-amber-400">SOUL</span>
          </span>
          <div>
            <p className="text-white/50 text-xs tracking-[3px] uppercase mb-3">
              Panel privado
            </p>
            <h2 className="font-serif text-4xl font-bold text-white leading-tight">
              Ideas para la<br />
              <em className="italic text-amber-400">mente digital</em>
            </h2>
            <p className="text-white/40 text-sm mt-4 max-w-xs leading-relaxed">
              Tu espacio para crear, publicar y gestionar contenido que conecta.
            </p>
          </div>
          <p className="text-white/20 text-xs">
            © 2026 DIGISOUL · Todos los derechos reservados
          </p>
        </div>
      </div>

      {/* LADO DERECHO — formulario */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 bg-white">

        {/* Logo mobile */}
        <div className="lg:hidden mb-10">
          <span className="font-serif text-2xl font-bold">
            DIGI<span className="text-amber-600">SOUL</span>
          </span>
        </div>

        <div className="max-w-sm w-full mx-auto">
          <p className="text-xs tracking-[3px] text-amber-600 uppercase mb-4">
            Acceso privado
          </p>
          <h1 className="font-serif text-3xl font-bold text-gray-900 mb-2">
            Bienvenido de vuelta
          </h1>
          <p className="text-gray-400 text-sm mb-10">
            Ingresa tu contraseña para acceder al panel.
          </p>

          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-500 tracking-wider uppercase">
                Contraseña
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 text-gray-900 outline-none focus:border-amber-500 transition-colors text-sm"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-black text-white text-sm font-medium tracking-wider hover:bg-gray-800 active:scale-[0.99] transition-all disabled:opacity-50 mt-2"
            >
              {loading ? 'Verificando...' : 'Entrar al panel →'}
            </button>
          </form>
        </div>
      </div>

    </div>
  )
}

export default LoginPage