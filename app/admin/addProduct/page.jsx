"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '@/Assets/assets'

const Page = () => {
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        title: "",
        subtitle: "",
        description: "",
        category: "Mindset",
        author: "Mabel Manturano",
        authorImg: "/author_img1.png"
    })

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }));
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('subtitle', data.subtitle);
        formData.append('description', data.description);
        formData.append('category', data.category);
        formData.append('author', data.author);
        formData.append('authorImg', data.authorImg);
        formData.append('image', image);

        const response = await axios.post('/api/blog', formData);
        if (response.data.success) {
            toast.success(response.data.msg)
            setImage(false);
            setData({
                title: "",
                subtitle: "",
                description: "",
                category: "Mindset",
                author: "Mabel Manturano",
                authorImg: "/author_img.png"
            });
        } else {
            toast.error("Error")
        }
    }

    return (
        <div className='flex-1 min-h-screen pt-8 px-4 sm:pt-12 sm:px-8 lg:px-16 pb-16'>

            <div className='mb-10'>
                <p className='text-xs tracking-[3px] text-amber-600 uppercase mb-1'>Admin</p>
                <h1 className='font-serif text-3xl font-bold text-gray-900'>Nuevo blog</h1>
                <p className='text-gray-400 text-sm mt-1'>Completa los campos para publicar</p>
            </div>

            <form onSubmit={onSubmitHandler} className='flex flex-col gap-8 max-w-2xl'>

                {/* Thumbnail */}
                <div>
                    <p className='text-sm font-medium text-gray-700 mb-3'>Imagen</p>
                    <label htmlFor="image" className='cursor-pointer block'>
                        <div className='w-full h-52 sm:h-64 border-2 border-dashed border-gray-200 hover:border-amber-400 transition-colors flex items-center justify-center bg-gray-50 overflow-hidden'>
                            {image
                                ? <img
                                    src={URL.createObjectURL(image)}
                                    alt=''
                                    className='w-full h-full object-cover'
                                />
                                : <div className='text-center px-4'>
                                    <div className='w-12 h-12 border border-gray-200 flex items-center justify-center mx-auto mb-3'>
                                        <span className='text-gray-300 text-2xl'>+</span>
                                    </div>
                                    <p className='text-gray-400 text-sm font-medium'>Click para subir imagen</p>
                                    <p className='text-gray-300 text-xs mt-1'>PNG, JPG, WEBP · Recomendado 1280×720</p>
                                </div>
                            }
                        </div>
                    </label>
                    <input
                        onChange={(e) => setImage(e.target.files[0])}
                        type="file"
                        id='image'
                        hidden
                        required
                    />
                </div>

                {/* Título */}
                <div>
                    <p className='text-sm font-medium text-gray-700 mb-2'>Título del blog</p>
                    <input
                        name='title'
                        onChange={onChangeHandler}
                        value={data.title}
                        className="w-full px-4 py-4 border border-gray-200 text-gray-900 outline-none focus:border-amber-400 transition-colors text-sm placeholder-gray-300"
                        type='text'
                        placeholder='Ej: El arte de pensar diferente en la era del scroll'
                        required
                    />
                </div>

                {/* Subtítulo */}
                <div>
                    <p className='text-sm font-medium text-gray-700 mb-2'>Subtítulo</p>
                    <input
                        name='subtitle'
                        onChange={onChangeHandler}
                        value={data.subtitle}
                        className="w-full px-4 py-4 border border-gray-200 text-gray-900 outline-none focus:border-amber-400 transition-colors text-sm placeholder-gray-300"
                        type='text'
                        placeholder='Ej: Una frase corta que complementa el título'
                    />
                </div>

                {/* Descripción */}
                <div>
                    <p className='text-sm font-medium text-gray-700 mb-2'>Contenido</p>
                    <textarea
                        name='description'
                        onChange={onChangeHandler}
                        value={data.description}
                        className="w-full px-4 py-4 border border-gray-200 text-gray-900 outline-none focus:border-amber-400 transition-colors text-sm resize-none placeholder-gray-300 leading-relaxed"
                        placeholder='Escribe el contenido de tu blog aquí...'
                        rows={10}
                        required
                    />
                    <p className='text-xs text-gray-300 mt-1 text-right'>
                        {data.description.length} caracteres
                    </p>
                </div>

                {/* Categoría + Autor — fila */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                    <div>
                        <p className='text-sm font-medium text-gray-700 mb-2'>Categoría</p>
                        <select
                            name="category"
                            onChange={onChangeHandler}
                            value={data.category}
                            className='w-full px-4 py-4 border border-gray-200 text-gray-700 outline-none focus:border-amber-400 transition-colors text-sm bg-white'
                        >
                            <option value="Mindset">Mindset</option>
                            <option value="Creatividad">Creatividad</option>
                            <option value="Vida Digital">Vida Digital</option>
                            <option value="Carrera">Carrera</option>
                        </select>
                    </div>
                    <div>
                        <p className='text-sm font-medium text-gray-700 mb-2'>Autor</p>
                        <input
                            name='author'
                            onChange={onChangeHandler}
                            value={data.author}
                            className="w-full px-4 py-4 border border-gray-200 text-gray-900 outline-none focus:border-amber-400 transition-colors text-sm placeholder-gray-300"
                            type='text'
                            placeholder='Tu nombre'
                        />
                    </div>
                </div>

                {/* Submit */}
                <div className='flex flex-col sm:flex-row gap-4 pt-2'>
                    <button
                        type="submit"
                        className='flex-1 py-4 bg-black text-white text-sm font-medium tracking-wider hover:bg-gray-800 active:scale-[0.99] transition-all'
                    >
                        Publicar blog →
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setImage(false);
                            setData({ title: "", subtitle: "", description: "", category: "Mindset", author: "Mabel Manturano", authorImg: "/author_img.png" });
                        }}
                        className='px-8 py-4 border border-gray-200 text-gray-500 text-sm font-medium hover:border-gray-400 transition-colors'
                    >
                        Limpiar
                    </button>
                </div>

            </form>
        </div>
    )
}

export default Page