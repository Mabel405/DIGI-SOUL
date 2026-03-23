"use client"
import React, { useEffect, useState } from 'react'
import BlogTableItem from '../../../Components/AdminComponents/BlogTableItem'
import axios from 'axios'
import { toast } from 'react-toastify'

const Page = () => {
    const [blogs, setBlogs] = useState([]);
    const [editModal, setEditModal] = useState(false);
    const [editData, setEditData] = useState({
        id: "",
        title: "",
        subtitle: "",
        description: "",
        category: "Mindset"
    });

    const fetchBlogs = async () => {
        const response = await axios.get('/api/blog');
        setBlogs(response.data.blogs);
    }

    useEffect(() => {
        fetchBlogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const deleteBlog = async (mongoId) => {
        const response = await axios.delete('/api/blog', {
            params: { id: mongoId }
        })
        toast.success(response.data.msg);
        fetchBlogs();
    }

    const editBlog = (mongoId) => {
        const blog = blogs.find(b => b._id === mongoId);
        if (!blog) return;
        setEditData({
            id: blog._id,
            title: blog.title || "",
            subtitle: blog.subtitle || "",
            description: blog.description || "",
            category: blog.category || "Mindset"
        });
        setEditModal(true);
    }

    const saveEdit = async () => {
        try {
            const response = await axios.put('/api/blog', editData);
            if (response.data.success) {
                toast.success("Blog actualizado");
                setEditModal(false);
                fetchBlogs();
            }
        } catch (error) {
            toast.error("Error al actualizar");
        }
    }

    return (
        <div className='flex-1 min-h-screen pt-8 px-4 sm:pt-12 sm:px-8 lg:px-16 pb-16'>

            <div className='mb-8'>
                <p className='text-xs tracking-[3px] text-amber-600 uppercase mb-1'>Admin</p>
                <h1 className='font-serif text-3xl font-bold text-gray-900'>Todos los blogs</h1>
                <p className='text-gray-400 text-sm mt-1'>{blogs.length} publicaciones</p>
            </div>

            {/* Mobile — cards */}
            <div className='flex flex-col gap-4 lg:hidden'>
                {blogs.length === 0 && (
                    <div className='py-16 text-center border border-gray-100'>
                        <p className='text-gray-300 text-sm'>No hay blogs publicados aún</p>
                    </div>
                )}
                {blogs.map((item, index) => (
                    <div key={index} className='border border-gray-100 p-5 flex justify-between items-start gap-4'>
                        <div className='flex-1'>
                            <span className='text-xs text-amber-600 tracking-wider'>{item.author}</span>
                            <p className='font-medium text-gray-900 mt-1 text-sm leading-snug'>{item.title}</p>
                            <p className='text-xs text-gray-400 mt-2'>{new Date(item.date).toDateString()}</p>
                        </div>
                        <div className='flex gap-2'>
                            <button
                                onClick={() => editBlog(item._id)}
                                className='text-xs text-amber-500 hover:text-amber-700 border border-amber-100 hover:border-amber-300 px-3 py-1 transition-colors'
                            >
                                Editar
                            </button>
                            <button
                                onClick={() => deleteBlog(item._id)}
                                className='text-xs text-red-400 hover:text-red-600 border border-red-100 hover:border-red-300 px-3 py-1 transition-colors'
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop — tabla */}
            <div className='hidden lg:block w-full border border-gray-100 overflow-hidden'>
                <table className='w-full text-sm'>
                    <thead>
                        <tr className='border-b border-gray-100 bg-gray-50'>
                            <th className='px-6 py-4 text-left text-xs tracking-wider text-gray-400 font-medium uppercase w-[25%]'>
                                Autor
                            </th>
                            <th className='px-6 py-4 text-left text-xs tracking-wider text-gray-400 font-medium uppercase w-[40%]'>
                                Título
                            </th>
                            <th className='px-6 py-4 text-left text-xs tracking-wider text-gray-400 font-medium uppercase w-[20%]'>
                                Fecha
                            </th>
                            <th className='px-6 py-4 text-left text-xs tracking-wider text-gray-400 font-medium uppercase w-[15%]'>
                                Acciones
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {blogs.map((item, index) => (
                            <BlogTableItem
                                key={index}
                                mongoId={item._id}
                                title={item.title}
                                author={item.author}
                                authorImg={item.authorImg}
                                date={item.date}
                                deleteBlog={deleteBlog}
                                editBlog={editBlog}
                            />
                        ))}
                    </tbody>
                </table>
                {blogs.length === 0 && (
                    <div className='py-16 text-center'>
                        <p className='text-gray-300 text-sm'>No hay blogs publicados aún</p>
                    </div>
                )}
            </div>

            {/* Modal editar */}
            {editModal && (
                <div className='fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4'>
                    <div className='bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto'>

                        <div className='flex items-center justify-between px-8 py-6 border-b border-gray-100'>
                            <div>
                                <p className='text-xs tracking-[3px] text-amber-600 uppercase mb-1'>Admin</p>
                                <h2 className='font-serif text-2xl font-bold text-gray-900'>Editar blog</h2>
                            </div>
                            <button
                                onClick={() => setEditModal(false)}
                                className='text-gray-300 hover:text-gray-600 transition-colors text-xl'
                            >
                                ✕
                            </button>
                        </div>

                        <div className='px-8 py-6 flex flex-col gap-6'>

                            <div>
                                <p className='text-sm font-medium text-gray-700 mb-2'>Título</p>
                                <input
                                    value={editData.title}
                                    onChange={e => setEditData({...editData, title: e.target.value})}
                                    className='w-full px-4 py-3 border border-gray-200 text-gray-900 outline-none focus:border-amber-400 transition-colors text-sm'
                                    type='text'
                                />
                            </div>

                            <div>
                                <p className='text-sm font-medium text-gray-700 mb-2'>Subtítulo</p>
                                <input
                                    value={editData.subtitle}
                                    onChange={e => setEditData({...editData, subtitle: e.target.value})}
                                    className='w-full px-4 py-3 border border-gray-200 text-gray-900 outline-none focus:border-amber-400 transition-colors text-sm'
                                    type='text'
                                />
                            </div>

                            <div>
                                <p className='text-sm font-medium text-gray-700 mb-2'>Categoría</p>
                                <select
                                    value={editData.category}
                                    onChange={e => setEditData({...editData, category: e.target.value})}
                                    className='w-full px-4 py-3 border border-gray-200 text-gray-700 outline-none focus:border-amber-400 transition-colors text-sm bg-white'
                                >
                                    <option value="Mindset">Mindset</option>
                                    <option value="Creatividad">Creatividad</option>
                                    <option value="Vida Digital">Vida Digital</option>
                                    <option value="Carrera">Carrera</option>
                                </select>
                            </div>

                            <div>
                                <p className='text-sm font-medium text-gray-700 mb-2'>Contenido</p>
                                <textarea
                                    value={editData.description}
                                    onChange={e => setEditData({...editData, description: e.target.value})}
                                    className='w-full px-4 py-3 border border-gray-200 text-gray-900 outline-none focus:border-amber-400 transition-colors text-sm resize-none leading-relaxed'
                                    rows={12}
                                />
                                <p className='text-xs text-gray-300 mt-1 text-right'>
                                    {editData.description.length} caracteres
                                </p>
                            </div>

                            <div className='flex gap-4 pt-2'>
                                <button
                                    onClick={saveEdit}
                                    className='flex-1 py-3 bg-black text-white text-sm font-medium tracking-wider hover:bg-gray-800 transition-all'
                                >
                                    Guardar cambios →
                                </button>
                                <button
                                    onClick={() => setEditModal(false)}
                                    className='px-6 py-3 border border-gray-200 text-gray-500 text-sm hover:border-gray-400 transition-colors'
                                >
                                    Cancelar
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}

export default Page