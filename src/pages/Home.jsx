import React from 'react'
import { Link } from 'react-router-dom'
import {
  Fingerprint,
  FileSearch,
  ShieldCheck,
} from "lucide-react";
import Privacy from '../components/Privacy'

const Home  = () => {
  return (
    <>
    <main className='bg-[#040a18] min-h-screen home-hero'> 
    <section className='flex flex-col items-center justify-center min-h-screen'>
     <div className='flex flex-col justify-center items-center gap-2 md:gap-1'>
      <h1 className='text-white text-5xl md:text-6xl font-poppins font-bold w-80 md:w-150 lg:w-260 m-10'>
       Know your <span className='text-blue-500'>files.</span>
       Trust their <span className='text-blue-500'>integrity.</span></h1>
       <p className='text-blue-50  text-md md:text-lg lg:text-lg xl:text-lg w-80 md:w-160 font-sans font-medium m-10'>Analyze your files, generate secure SHA-256 hashes, and verify file integrity with ease. Simple, transparent, and designed to keep your files under your control.</p>
      <div className='flex items-center justify-center gap-10'>
       <Link to='/scanner' className='bg-blue-600 text-white px-6 py-3 rounded-md mt-10 hover:bg-blue-700 transition-colors duration-300 font-semibold'>Start Scanning</Link>
       <button className='bg-transparent text-blue-500 border border-blue-500 px-6 py-3 rounded-md mt-10 ml-4 hover:bg-blue-500 hover:text-white transition-colors duration-300 font-semibold'>Learn More</button>
      </div>
      <div className='flex flex-col gap-8 md:flex-row md:gap-10 pt-15 md:pt-25'>
        <p className='inline-flex gap-4 text-white text-[17px] font-semibold uppercase'><Fingerprint size={32} className='text-blue-500'/> SHA-256 Hashing</p>
        <p className='inline-flex gap-4 text-white text-[17px] font-semibold uppercase'><FileSearch size={32} className='text-blue-500'/> File Analysis</p>
        <p className='inline-flex gap-4 text-white text-[17px] font-semibold uppercase'><ShieldCheck size={32} className='text-blue-500'/> Integrity Verification</p>
      </div>
     </div>
    </section>
    <Privacy />
    </main>
    </>
  )
}

export default Home;