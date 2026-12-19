import React from 'react'
import { ShieldCheck } from "lucide-react";
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
    <div className='bg-[#04080efd] py-3 w-full max-w-8xl flex flex-col items-center gap-5'>
      <div className='flex flex-col md:flex-row gap-5 md:gap-40 lg:gap-45 xl:gap-50'>
       <div className='flex flex-col gap-4 mt-2 justify-center items-center md:items-start'>
        <h1 className='text-white text-xl font-semibold inline-flex gap-2'><ShieldCheck size={32} className='text-blue-500'/> File guard </h1>
        <p className='text-gray-300 text-sm font-semibold'>Simple tools to analyze files and verify their integrity.</p>
        </div>
        <div className='flex flex-row gap-20 justify-center'>
            <div className='hidden md:block border-l border-gray-700 self-stretch'></div>
            <div className='flex flex-col gap-1'>
                <h1 className='text-white text-lg font-semibold'>Links</h1>
                <Link to='/' className='text-gray-400 text-sm font-semibold hover:text-blue-500 transition-colors duration-300'>Home</Link>
                <Link to='/scanner' className='text-gray-400 text-sm font-semibold hover:text-blue-500 transition-colors duration-300'>Scanner</Link>
                <Link to='/history' className='text-gray-400 text-sm font-semibold hover:text-blue-500 transition-colors duration-300'>History</Link>
            </div>
            <div className='flex flex-col gap-1'>
                <h1 className='text-white text-lg font-semibold'>Project</h1>
                <Link to='/' className='text-gray-400 text-sm font-semibold hover:text-blue-500 transition-colors duration-300'>GitHub</Link>
                <Link to='/scanner' className='text-gray-400 text-sm font-semibold hover:text-blue-500 transition-colors duration-300'>Documentation</Link>
                <Link to='/history' className='text-gray-400 text-sm font-semibold hover:text-blue-500 transition-colors duration-300'>Contact</Link>
            </div>
        </div>
        </div>
        <div className='border-b border-gray-700 w-9/12 md:w-6/12'></div>  
        <p className='text-gray-400 text-sm font-semibold mx-auto'>© 2026 File guard. All rights reserved.</p>
    </div>
  )
}

export default Footer