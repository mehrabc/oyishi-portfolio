"use client"
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DownloadPDF from './DownloadPDF';
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [selectedMenuItem, setSelectedMenuItem] = useState("")
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);
    const navItems = [
        { name: 'HOME', href: '/' },
        { name: 'WORK', href: '/#work' },
        { name: 'EXPERIENCE', href: '/#experience' },
        { name: 'ABOUT', href: '/#about' },
    ];

    const menuVariants = {
        hidden: {
            opacity: 0,
            scale: 0.95,
            filter: 'blur(8px)',
            borderColor: 'rgba(255,255,255,0)',
            transition: {
                when: 'afterChildren',
                staggerChildren: 0.05,
                staggerDirection: -1,
                ease: 'easeInOut',
            },
        },
        visible: {
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            borderColor: 'rgba(255,255,255,1)',
            transition: {
                when: 'beforeChildren',
                staggerChildren: 0.1,
                ease: 'easeOut',
                duration: 0.3,
            },
        },
        exit: {
            opacity: 0,
            scale: 0.95,
            filter: 'blur(6px)',
            borderColor: 'rgba(255,255,255,0)',
            transition: {
                when: 'afterChildren',
                staggerChildren: 0.05,
                staggerDirection: -1,
                ease: 'easeInOut',
                duration: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 20,
            filter: 'blur(6px)',
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                duration: 0.5,
                ease: 'easeOut',
            },
        },
        exit: {
            opacity: 0,
            y: 10,
            filter: 'blur(4px)',
            transition: {
                duration: 0.3,
                ease: 'easeInOut',
            },
        },
    };
    return (
        <nav className="flex text-sm text-white font-semibold p-5 iphone:justify-end justify-start mr-8 select-none mb-10 iphone:mb-36 ">
            {/* Hamburger Icon */}
            <div className="iphone:hidden">
                <button onClick={toggleMenu}>
                    {menuOpen ? <X size={28} className="text-[#FF6B35]" /> : <Menu size={28} className="text-[#FF6B35]" />}
                </button>
            </div>

            <div className="hidden iphone:flex gap-7 items-center">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="relative group text-center transition-all duration-500 hover:text-[#FF6B35] focus:text-[#FF6B35]"
                    >
                        {item.name}
                        <span className="absolute left-0 right-0 -bottom-1 w-0 h-0.5 bg-[#FF6B35] mx-auto transition-all duration-500 
              group-hover:w-full group-focus:w-2 group-focus:bg-white">
                        </span>
                    </Link>
                ))}
                {/* <DownloadButton /> */} <DownloadPDF />
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={menuVariants}
                        className="absolute top-16 left-6 p-6 bg-[#121212] flex flex-col items-start gap-6 py-6 iphone:hidden z-50 shadow-md"
                        style={{
                            border: '1px solid white',
                            borderColor: 'rgba(255,255,255,0)', // Will animate this
                        }}
                    >
                        {navItems.map((item, i) => (
                            <motion.div key={item.name} variants={itemVariants} onClick={() => setSelectedMenuItem(`${item.name}`)}>

                                <Link
                                    href={item.href}
                                    // onClick={() => setMenuOpen(false)}
                                    className={` text-lg transition-all duration-300 ${selectedMenuItem === item.name ? "border-l-2 border-white p-2 text-[#FF6B35] " : "text-white"}`}
                                >
                                    {item.name}
                                </Link>
                            </motion.div>
                        ))}

                        <motion.div variants={itemVariants}>
                            {/* <DownloadButton /> */} <DownloadPDF />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </nav>
    );
};

export default Navbar;