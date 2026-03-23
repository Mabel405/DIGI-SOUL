"use client"
import React, { useState, useEffect } from "react";
import BlogItem from "./BlogItem"
import axios from 'axios'

const BlogList = () => {
    const [menu, setMenu] = useState("Todo");
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        const fetchBlogs = async () => {
            const response = await axios.get('/api/blog');
            setBlogs(response.data.blogs);
        }
        fetchBlogs();
    }, [])

    const categories = ["Todo", "Mindset", "Creatividad", "Vida Digital", "Carrera"]

    return (
        <div className="px-5 lg:px-28">

            {/* Filtros */}
            <div className="flex justify-center gap-4 my-16 flex-wrap">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setMenu(cat)}
                        className={`text-sm tracking-wider px-8 py-3 border transition-all font-medium
                            ${menu === cat
                                ? "bg-black text-white border-black"
                                : "bg-white text-gray-500 border-gray-200 hover:border-amber-400 hover:text-amber-600"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid de blogs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10 mb-24">
                {blogs
                    .filter((item) => menu === "Todo" ? true : item.category === menu)
                    .map((item, index) => (
                        <BlogItem
                            key={index}
                            id={item._id}
                            image={item.image}
                            title={item.title}
                            subtitle={item.subtitle}
                            description={item.description}
                            category={item.category}
                        />
                    ))}
            </div>

        </div>
    )
}

export default BlogList