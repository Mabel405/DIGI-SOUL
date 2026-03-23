"use client"
import React, { useState } from "react";
import axios from "axios";
import { toast } from 'react-toastify';
import Link from "next/link";

const Header = () => {
  const [email, setEmail] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("email", email);
    const response = await axios.post('/api/email', formData);
    if (response.data.success) {
      toast.success(response.data.msg);
      setEmail("");
    } else {
      toast.error("Error")
    }
  }

  return (
    <div className="w-full">

      {/* Nav */}
      <nav className="flex justify-between items-center px-8 lg:px-28 py-6 border-b border-gray-100">
        <span className="font-serif text-3xl font-bold tracking-tight text-gray-900">
          DIGI<span className="text-amber-600">SOUL</span>
        </span>
        <Link
          href="/login"
          className="text-sm font-medium py-3 px-7 border border-black hover:bg-black hover:text-white transition-all tracking-wider"
        >
          Mi Panel →
        </Link>
      </nav>

      {/* Hero */}
      <div className="text-center px-5 py-28 lg:py-40 max-w-5xl mx-auto">

        <p className="text-sm tracking-[4px] text-amber-600 uppercase mb-8">
          Ideas que conectan
        </p>

        <h1 className="font-serif text-6xl sm:text-8xl font-bold text-gray-900 leading-tight mb-8">
          Notas para la <br />
          <em className="italic text-amber-600">mente digital</em>
        </h1>

        <p className="text-gray-400 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-14">
          Reflexiones sobre creatividad, carrera y la vida en el mundo digital.
          Contenido que provoca, inspira y construye.
        </p>

        {/* Subscribe */}
        <form
          onSubmit={onSubmitHandler}
          className="flex max-w-xl mx-auto border border-gray-200 hover:border-amber-400 transition-colors"
        >
          <input
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-6 py-5 text-base text-gray-900 outline-none bg-white placeholder-gray-300"
            required
          />
          <button
            type="submit"
            className="px-10 py-5 bg-black text-white text-base font-medium tracking-wider hover:bg-gray-800 transition-colors"
          >
            Suscribirse
          </button>
        </form>

      </div>
    </div>
  )
}

export default Header;