import React from 'react'
import Image from 'next/image'
import { assets } from '@/Assets/assets'

const BlogTableItem = ({ authorImg, title, author, date, deleteBlog, editBlog, mongoId }) => {
    const BlogDate = new Date(date);

    return (
        <tr className='bg-white border-b'>
            <th scope="row" className='items-center gap-3 hidden sm:flex px-6 py-4 font-medium text-gray-900 whitespace-nowrap'>
                <Image width={40} height={40} src={authorImg ? authorImg : assets.profile_icon1} alt={author ? author : "Author"} />
                <p>{author ? author : "No author"}</p>
            </th>
            <td className='px-6 py-4'>
                {title ? title : "no title"}
            </td>
            <td className='px-6 py-4'>
                {BlogDate.toDateString()}
            </td>
            <td className='px-6 py-4'>
                <div className='flex items-center gap-3'>
                    <button
                        onClick={() => editBlog(mongoId)}
                        className='text-xs text-amber-500 hover:text-amber-700 border border-amber-100 hover:border-amber-300 px-3 py-1 transition-colors'
                    >
                        Editar
                    </button>
                    <button
                        onClick={() => deleteBlog(mongoId)}
                        className='text-xs text-red-400 hover:text-red-600 border border-red-100 hover:border-red-300 px-3 py-1 transition-colors'
                    >
                        Eliminar
                    </button>
                </div>
            </td>
        </tr>
    )
}

export default BlogTableItem