import React from 'react'
import es from "../assets/Sales/es.png";
import { ChevronFirst, MoreVertical } from 'lucide-react';
import { Link } from "react-router-dom"

const Sidebar = ({ children}) => {
  return (
    <>
       <aside className='h-screen '>
            <nav className='h-full flex flex-col bg-white border-r shadow-sm'>
                <div className='p-4 flex justify-between items-center gap-2 mb-6'>
                    <img src={es} alt="" className='w-8' />
                    <p className='mx-auto'> SMP </p>
                    <button className='p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100'>
                        {/* <ChevronFirst/> */}
                    </button>
                </div>
                <ul className='flex-1 px-3 flex flex-col gap-3'>{children}</ul>
                <div className="border-t flex flex-row justify-center align-center  ">
                    <img src={es} className='w-10 h-10 rounded-md'/>
                    <div className="flex justify-around items-center overflow-hidden w-52 ml-3  ">
                        <div className="leading-4">
                            <h4 className='font-semibold'>Excellent</h4>
                            <span className='text-xs text-gray-500'> karan@gmail.com </span>
                        </div>
                        <MoreVertical size={20}/>
                    </div>
                </div>
            </nav>
       </aside>
    </>
  )
}

export default Sidebar
export function SidebarItems({icon , text , active , alert }){
    return (

        /* ${active ? 
        "bg-linear-to-tr from-indigo-200 to-indigo-100 text-indigo-800" : 
        "hover:bg-indigo-50 text-gray-600"} */
        <li className={`relative flex items-center py-2 px-3 my-1 font-medium 
        rounded-md cursor-pointer transition-colors group`} >
            {icon}
            <a className='w-52 ml-3' href='/sher'>{text}</a>
            { alert && (
                <div className="absolute right-2 w-2 h-2 rounded bg-indigo-400"></div>
            )}
        </li>
    )
};


