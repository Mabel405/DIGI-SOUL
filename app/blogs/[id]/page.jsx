"use client"
import Footer from '@/Components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Page = ({ params }) => {
    const { id } = React.use(params);
    const [data, setData] = useState(null);

    useEffect(() => {
        const fetchBlogData = async () => {
            try {
                const response = await axios.get('/api/blog', {
                    params: { id }
                })
                setData(response.data.blog);
            } catch (error) {
                console.error("Error fetching blog data:", error);
            }
        }
        fetchBlogData();
    }, [id])

    const categoryColors = {
        "Mindset": "bg-amber-50 text-amber-700",
        "Creatividad": "bg-teal-50 text-teal-700",
        "Vida Digital": "bg-purple-50 text-purple-700",
        "Carrera": "bg-orange-50 text-orange-700",
    }

    if (!data) return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="text-gray-300 text-sm tracking-wider animate-pulse">Cargando...</p>
        </div>
    )

    return (
        <div className="min-h-screen bg-white">

            {/* Nav */}
            <nav className="flex justify-between items-center px-8 lg:px-28 py-5 border-b border-gray-100">
                <Link href='/'>
                    <span className="font-serif text-2xl font-bold tracking-tight text-gray-900">
                        DIGI<span className="text-amber-600">SOUL</span>
                    </span>
                </Link>
                <Link
                    href="/"
                    className="text-xs font-medium py-2 px-5 border border-black hover:bg-black hover:text-white transition-all tracking-wider"
                >
                    ← Volver
                </Link>
            </nav>

            {/* Hero del blog */}
            <div className="bg-gray-50 px-8 lg:px-28 py-16 lg:py-24">
                <div className="max-w-3xl mx-auto text-center">

                    {/* Categoría */}
                    <span className={`text-xs font-medium tracking-widest uppercase px-3 py-1 ${categoryColors[data.category] || "bg-gray-100 text-gray-600"}`}>
                        {data.category}
                    </span>

                    {/* Título */}
                    <h1 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 leading-tight mt-6 mb-4">
                        {data.title}
                    </h1>

                    {/* Subtítulo */}
                    {data.subtitle && (
                        <p className="text-lg sm:text-xl text-gray-500 italic mb-8 max-w-xl mx-auto leading-relaxed">
                            {data.subtitle}
                        </p>
                    )}

                    {/* Autor */}
                    <div className="flex items-center justify-center gap-3">
                        <Image
                            src={data.authorImg}
                            width={44}
                            height={44}
                            alt={data.author}
                            className="rounded-full border border-gray-200"
                        />
                        <div className="text-left">
                            <p className="text-sm font-medium text-gray-900">{data.author}</p>
                            <p className="text-xs text-gray-400">
                                {new Date(data.date).toLocaleDateString('es-PE', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Imagen principal */}
            <div className="max-w-4xl mx-auto px-5 lg:px-0 -mt-8">
                <Image
                    src={data.image}
                    width={1280}
                    height={720}
                    alt={data.title}
                    className="w-full object-cover border border-gray-100 shadow-sm"
                />
            </div>

            {/* Contenido */}
            <div className="max-w-4xl mx-auto px-5 lg:px-0 py-16">
                <div className="text-gray-700 text-lg sm:text-2xl leading-relaxed space-y-6">
                    {data.description.split('\n').filter(p => p.trim() !== '').map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                    ))}
                </div>

                {/* Divider */}
                <div className="flex items-center gap-4 my-16">
                    <div className="flex-1 h-px bg-gray-100" />
                    <span className="text-gray-300 text-xs tracking-widest uppercase">Fin del artículo</span>
                    <div className="flex-1 h-px bg-gray-100" />
                </div>


                {/* Volver */}
                <div className="mt-16">
                    <Link
                        href="/"
                        className="text-sm font-medium tracking-wider text-amber-600 hover:text-amber-800 transition-colors"
                    >
                        ← Ver todos los artículos
                    </Link>
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default Page