"use client"
import React, { useEffect, useState } from 'react'
import SubsTableItem from '../../../Components/AdminComponents/SubsTableItem'
import axios from 'axios'
import { toast } from 'react-toastify'

const Page = () => {
    const [emails, setEmails] = useState([]);

    const fetchEmails = async () => {
        const response = await axios.get('/api/email');
        setEmails(response.data.emails);
    }

    const deleteEmail = async (mongoId) => {
        const response = await axios.delete('/api/email', {
            params: { id: mongoId }
        })
        if (response.data.success) {
            toast.success(response.data.msg);
            fetchEmails();
        } else {
            toast.error("Error");
        }
    }

    useEffect(() => {
        fetchEmails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className='flex-1 min-h-screen pt-8 px-4 sm:pt-12 sm:px-8 lg:px-16 pb-16'>

            <div className='mb-8'>
                <p className='text-xs tracking-[3px] text-amber-600 uppercase mb-1'>Admin</p>
                <h1 className='font-serif text-3xl font-bold text-gray-900'>Suscripciones</h1>
                <p className='text-gray-400 text-sm mt-1'>{emails.length} suscriptores</p>
            </div>

            {/* Mobile — cards */}
            <div className='flex flex-col gap-4 lg:hidden'>
                {emails.length === 0 && (
                    <div className='py-16 text-center border border-gray-100'>
                        <p className='text-gray-300 text-sm'>No hay suscriptores aún</p>
                    </div>
                )}
                {emails.map((item, index) => (
                    <div key={index} className='border border-gray-100 p-5 flex justify-between items-center gap-4'>
                        <div>
                            <p className='text-sm text-gray-900 font-medium'>{item.email}</p>
                            <p className='text-xs text-gray-400 mt-1'>{new Date(item.date).toDateString()}</p>
                        </div>
                        <button
                            onClick={() => deleteEmail(item._id)}
                            className='text-xs text-red-400 hover:text-red-600 border border-red-100 hover:border-red-300 px-3 py-1 transition-colors'
                        >
                            Eliminar
                        </button>
                    </div>
                ))}
            </div>

            {/* Desktop — tabla */}
            <div className='hidden lg:block w-full border border-gray-100 overflow-hidden'>
                <table className='w-full text-sm'>
                    <thead>
                        <tr className='border-b border-gray-100 bg-gray-50'>
                            <th className='px-6 py-4 text-left text-xs tracking-wider text-gray-400 font-medium uppercase w-[60%]'>
                                Email
                            </th>
                            <th className='px-6 py-4 text-left text-xs tracking-wider text-gray-400 font-medium uppercase w-[30%]'>
                                Fecha
                            </th>
                            <th className='px-6 py-4 text-left text-xs tracking-wider text-gray-400 font-medium uppercase w-[10%]'>
                                Acción
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {emails.map((item, index) => (
                            <SubsTableItem
                                key={index}
                                mongoId={item._id}
                                deleteEmail={deleteEmail}
                                email={item.email}
                                date={item.date}
                            />
                        ))}
                    </tbody>
                </table>
                {emails.length === 0 && (
                    <div className='py-16 text-center'>
                        <p className='text-gray-300 text-sm'>No hay suscriptores aún</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Page