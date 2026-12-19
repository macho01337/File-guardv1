import React from 'react'
import {
  CloudOff,
  LockKeyhole,
  Monitor,
} from "lucide-react";

const Privacy = () => {
  return (
        <div className='flex flex-col items-center h-220 md:h-140'>
           <div className='flex flex-col gap-10 items-center justify-center'>
            <h1 className='text-white text-3xl md:text-5xl lg:text-5xl xl:text-5xl font-poppins font-bold mt-10'>Your files. Your <span className='text-blue-500'>control.</span></h1>
            <p className='text-blue-50 text-md md:text-lg lg:text-lg xl:text-lg w-65 md:w-150'>FileGuard processes your files directly in your browser. Your files are never uploaded to a server, keeping your data private and under your control</p>
            <div className='flex flex-col md:flex-row justify-center gap-10 md:gap-20 mt-10'>
            <div className='bg-[#000c27ce] h-35 w-55 gap-2 flex flex-col items-center justify-center rounded-lg'><Monitor size={32} className='text-blue-500'/><h1 className='text-white  text-[18px] font-semibold'>Browser based</h1><p className='text-gray-400 text-[12px]'>Processing happens locally.</p></div>
            <div className='bg-[#000c27ce] h-35 w-55 gap-2 flex flex-col items-center justify-center rounded-lg'><CloudOff size={32} className='text-blue-500' /><h1 className='text-white  text-[18px] font-semibold'>No uploads</h1><p className='text-gray-400 text-[12px]'>Your files are never sent to a server.</p></div>
            <div className='bg-[#000c27ce] h-35 w-55 gap-2 flex flex-col items-center justify-center rounded-lg'><LockKeyhole size={32} className='text-blue-500' /><h1 className='text-white text-[18px] font-semibold'>Private by designs</h1><p className='text-gray-400 text-[12px]'>Your data is protected by design.</p></div>
            </div>
           </div>
      </div>
  )
}

export default Privacy