import React from 'react';

import { resourcesLinks, platformLinks, communityLinks } from '../constants';
import logo from '../assets/logo.png';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className='mt-20 border-t border-neutral-700 pt-10'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-15 pb-10'>
            <div>
                <h3 className='text-md font-semibold mb-4'>Resources</h3>
                <ul className='space-y-2'>
                    {resourcesLinks.map((link, index) => (
                        <li key={index}>
                            <a className='text-neutral-500 hover:text-white' href={link.href}>{link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className='text-md font-semibold mb-4'>Platform</h3>
                <ul className='space-y-2'>
                    {platformLinks.map((link, index) => (
                        <li key={index}>
                            <a className='text-neutral-500 hover:text-white' href={link.href}>{link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className='text-md font-semibold mb-4'>Community</h3>
                <ul className='space-y-2'>
                    {communityLinks.map((link, index) => (
                        <li key={index}>
                            <a className='text-neutral-500 hover:text-white' href={link.href}>{link.text}</a>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className='text-md font-semibold mb-4'>Join Our Newsletter</h3>
                <p className='text-neutral-500 my-4'>Join 2500+ others and never miss out on new tips, tutorials, and more</p>
                <form className='flex flex-row flex-wrap'>
                    <input type="email" className='text-neutral-500 w-2/3 p-2 border border-orange-700' placeholder='Enter your email' />
                    <button className='p-2 w-1/3 bg-orange-600 text-white hover:bg-orange-700 cursor-pointer'>Subscribe</button>
                </form>
            </div>
        </div>

        <div className='w-full bg-neutral-900 text-neutral-500 px-10'>
            <div className='max-w-7xl flex flex-col sm:flex-row justify-between items-center py-6 mx-auto gap-y-6'>
                <div className='text-center'>
                    <div>
                        Copyright <strong><span>company</span></strong>. All Rights Reserved
                    </div>
                    <div>
                        Designed by <a href="#" className='text-orange-500'>Tailwind Css</a>
                    </div>
                </div>
                <div>
                    <a href="#" target="_blank" rel="noreferrer">
                        <FaFacebookF className='text-blue-600 w-10 h-10 lg:w-12 lg:h-12 bg-white hover:bg-orange-600 mx-2 inline-block 
                        p-2 rounded-full' />
                    </a>
                    <a href="#" target="_blank" rel="noreferrer">
                        <FaTwitter className='text-sky-500 w-10 h-10 lg:w-12 lg:h-12 bg-white hover:bg-orange-600 mx-2 inline-block p-2 rounded-full' />
                    </a>
                    <a href="#" target="_blank" rel="noreferrer">
                        <FaYoutube className='text-red-600 w-10 h-10 lg:w-12 lg:h-12 bg-white hover:bg-orange-600 mx-2 inline-block p-2 rounded-full ' />
                    </a>
                    <a href="#" target="_blank" rel="noreferrer">
                        <FaInstagram className='text-pink-600 w-10 h-10 lg:w-12 lg:h-12 bg-white hover:bg-orange-600 mx-2 inline-block p-2 rounded-full' />
                    </a>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer;
