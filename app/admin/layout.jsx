import SideBar from "../../Components/AdminComponents/SideBar";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function Layout({ children }) {
    return (
        <div className="flex min-h-screen bg-white">
            <ToastContainer theme="light" />

            {/* Sidebar */}
            <SideBar />

            {/* Contenido principal */}
            <div className="flex flex-col flex-1 min-w-0">

                {/* Top bar */}
                <div className="flex items-center justify-between w-full py-4 px-6 sm:px-10 border-b border-gray-100 bg-white sticky top-0 z-10">
                    <div>
                        <span className="font-serif text-lg font-bold text-gray-900">
                            DIGI<span className="text-amber-600">SOUL</span>
                        </span>
                        <span className="text-gray-300 mx-2">·</span>
                        <span className="text-xs text-gray-400 tracking-wider uppercase">Admin Panel</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                        <span className="text-amber-700 text-xs font-bold">DS</span>
                    </div>
                </div>

                {/* Página */}
                {children}
            </div>
        </div>
    )
}