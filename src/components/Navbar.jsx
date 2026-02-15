import React, {useState} from 'react';

import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';
import { Link } from 'react-scroll';

const Navbar = () => {

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  }

  return (
    <nav className='sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80'>
      <div className='container px-4 lg:px-12 mx-auto relative text-sm'>
        <div className='flex justify-between items-center'>
            <div className='flex items-center flex-shrink-0'>
                <img className='w-10 h-10 mr-2' src={logo} alt="logo" />
                <span className='text-xl tracking-tight'>VirtualR</span>
            </div>
            <ul className='hidden lg:flex ml-14 space-x-10'>
              <li><Link to='hero' smooth={true} offset={-230} duration={400} className='cursor-pointer'>Home</Link></li>
              <li><Link to='features' smooth={true} offset={-120} duration={400} className='cursor-pointer'>Features</Link></li>
              <li><Link to='workflow' smooth={true} offset={-120} duration={400} className='cursor-pointer'>Workflow</Link></li>
              <li><Link to='pricing' smooth={true} offset={-120} duration={400} className='cursor-pointer'>Pricing</Link></li>
              <li><Link to='testimonials' smooth={true} offset={-120} duration={400} className='cursor-pointer'>Testimonials</Link></li>
            </ul>
            <div className='hidden lg:flex justify-center items-center space-x-12'>
              <a href="#" className='py-2 px-3 border rounded-md'>Sign In</a>
              <a href="#" className='bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md'>Create an account</a>
            </div>

            <div className='lg:hidden md:flex flex-col justify-end'>
              <button onClick={toggleNavbar} className='cursor-pointer'>
                {mobileDrawerOpen ? <X /> : <Menu />}
              </button>
            </div>
        </div>
        {mobileDrawerOpen && (
          <div className='fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center border-b border-neutral-700/80 lg:hidden'>
            <ul>
              <li className='py-4'><Link to='hero' smooth={true} offset={-230} duration={400} className='cursor-pointer'>Home</Link></li>
              <li className='py-4'><Link to='features' smooth={true} offset={-120} duration={400} className='cursor-pointer'>Features</Link></li>
              <li className='py-4'><Link to='workflow' smooth={true} offset={-120} duration={400} className='cursor-pointer'>Workflow</Link></li>
              <li className='py-4'><Link to='pricing' smooth={true} offset={-120} duration={400} className='cursor-pointer'>Pricing</Link></li>
              <li className='py-4'><Link to='testimonials' smooth={true} offset={-120} duration={400} className='cursor-pointer'>Testimonials</Link></li>
            </ul>
            <div className='flex space-x-6'>
              <a href="#" className='py-2 px-3 border rounded-md'>Sign In</a>
              <a href="#" className='bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md'>Create an account</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar;
