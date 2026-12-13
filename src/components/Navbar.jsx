import { Link } from "react-router-dom";
import { ShieldCheck, Menu, X } from "lucide-react";
import { useState } from "react";


const Navbar = () => {
   const [isOpen, setIsOpen] = useState(false);

   const toggleMenu = () => {
      setIsOpen(!isOpen);
   }

  return (
    <nav className='bg-[#02070e] shadow-md  h-16 fixed z-10 w-full flex flex-row items-center justify-between px-4'>
     <div className='flex items-center ml-4 sm:hidden md:flex lg:flex xl:flex'>
      <ShieldCheck size={32} color='white' />
      <Link to='/' className='text-white text-lg font-bold ml-2'>File Guard</Link>
     </div>
     <div className='hidden md:flex lg:flex xl:flex'>
      <Link to='/' className='text-white text-lg font-poppins ml-4'>Home</Link>
      <Link to='/scanner' className='text-white text-lg font-poppins ml-4'>Scanner</Link>
      <Link to='/history' className='text-white text-lg font-poppins ml-4'>History</Link> 
     </div>
     <button className='text-white ml-4 md:hidden' onClick={toggleMenu}>
      {isOpen ? <X size={32}/> : <Menu size={32} />}
      </button>
     {isOpen && (
      <div className='absolute top-16 right-0 bg-blue-950 w-full flex flex-col items-center md:hidden'>
        <Link to='/' className='text-white text-lg font-poppins py-2'>Home</Link>
        <Link to='/scanner' className='text-white text-lg font-poppins py-2'>Scanner</Link>
        <Link to='/history' className='text-white text-lg font-poppins py-2'>History</Link>
      </div>
     )}
    </nav>
  )
}

export default Navbar