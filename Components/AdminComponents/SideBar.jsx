"use client"
import { assets } from '@/Assets/assets'
import Image from 'next/image'
import React from 'react'
import Link from 'next/link'
import axios from 'axios'
import { useRouter } from 'next/navigation'

const SideBar = () => {
  const router = useRouter()

  const handleLogout = async () => {
    await axios.delete('/api/auth')
    router.push('/')
  }

  return (
    <div className='flex flex-col bg-white border-r border-gray-100 min-h-screen w-16 sm:w-64 shrink-0'>

      {/* Logo */}
      <div className='px-4 sm:px-8 py-5 border-b border-gray-100'>
        <span className='font-serif text-xl font-bold text-gray-900 hidden sm:block'>
          DIGI<span className='text-amber-600'>SOUL</span>
        </span>
        <span className='font-serif text-lg font-bold text-amber-600 sm:hidden'>D</span>
      </div>

      {/* Nav links */}
      <div className='flex flex-col gap-1 px-2 sm:px-4 py-6 flex-1'>

        <Link
          href='/admin/addProduct'
          className='flex items-center gap-3 px-3 py-3 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors group'
        >
          <Image src={assets.add_icon} alt='' width={18} className='opacity-50 group-hover:opacity-100 transition-opacity' />
          <span className='hidden sm:block text-sm font-medium tracking-wide'>Nuevo blog</span>
        </Link>

        <Link
          href='/admin/blogList'
          className='flex items-center gap-3 px-3 py-3 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors group'
        >
          <Image src={assets.blog_icon} alt='' width={18} className='opacity-50 group-hover:opacity-100 transition-opacity' />
          <span className='hidden sm:block text-sm font-medium tracking-wide'>Lista de blogs</span>
        </Link>

        <Link
          href='/admin/subscriptions'
          className='flex items-center gap-3 px-3 py-3 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors group'
        >
          <Image src={assets.email_icon} alt='' width={18} className='opacity-50 group-hover:opacity-100 transition-opacity' />
          <span className='hidden sm:block text-sm font-medium tracking-wide'>Suscripciones</span>
        </Link>

      </div>

      {/* Logout — abajo del todo */}
      <div className='px-2 sm:px-4 py-6 border-t border-gray-100'>
        <button
          onClick={handleLogout}
          className='flex items-center gap-3 px-3 py-3 w-full text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors group'
        >
          <span className='text-lg leading-none'>→</span>
          <span className='hidden sm:block text-sm font-medium tracking-wide'>Cerrar sesión</span>
        </button>
      </div>

    </div>
  )
}

export default SideBar