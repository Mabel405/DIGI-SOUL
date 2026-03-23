import React from "react";
import Image from "next/image";
import Link from 'next/link'

const categoryColors = {
    "Mindset": "bg-amber-50 text-amber-700",
    "Creatividad": "bg-teal-50 text-teal-700",
    "Vida Digital": "bg-purple-50 text-purple-700",
    "Carrera": "bg-orange-50 text-orange-700",
}

const BlogItem = ({ title, subtitle, description, category, image, id }) => {
    return (
        <div className="flex flex-col bg-white border border-gray-100 hover:border-amber-300 hover:shadow-[4px_4px_0px_#d97706] transition-all duration-200">

            {/* Imagen */}
            <Link href={`/blogs/${id}`}>
                <div className="overflow-hidden">
                    <Image
                        src={image}
                        alt={title}
                        width={400}
                        height={250}
                        className="w-full h-[200px] object-cover hover:scale-105 transition-transform duration-300"
                    />
                </div>
            </Link>

            {/* Contenido */}
            <div className="p-6 flex flex-col flex-1">

                {/* Tag categoría */}
                <span className={`text-xs font-medium tracking-widest uppercase px-3 py-1 self-start mb-4 ${categoryColors[category] || "bg-gray-100 text-gray-600"}`}>
                    {category}
                </span>

                <h3 className="font-serif text-lg font-bold text-gray-900 leading-snug mb-1">
                    {title}
                </h3>

                {subtitle && (
                    <p className="text-sm text-gray-500 italic mb-3">
                        {subtitle}
                    </p>
                )}

                <div className="flex-1" />

                <Link
                    href={`/blogs/${id}`}
                    className="text-xs font-medium tracking-wider text-amber-600 hover:text-amber-800 transition-colors flex items-center gap-2"
                >
                    Leer más →
                </Link>

            </div>
        </div>
    )
}

export default BlogItem