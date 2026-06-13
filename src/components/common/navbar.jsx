import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useAuth } from '@/context/auth-context'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { userInfo, logout } = useAuth()
    const location = useLocation()
    const navigate = useNavigate()

    const navOptions = [
        { name: "Home", href: "/" },
        { name: "About", href: "#about" },
        { name: "Schedule", href: "#schedule" },
        { name: "Venue", href: "#venue" },
    ]

    const scrollToLogin = () => {
        setIsOpen(false);
        if (location.pathname !== "/") {
            navigate("/#banner");
            return;
        }
        const input = document.getElementById('email-input');
        if (input) {
            input.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => input.focus(), 600);
        } else {
            const banner = document.getElementById('banner');
            if (banner) {
                banner.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }

    const handleNavClick = (e, href) => {
        setIsOpen(false);
        if (href.startsWith("#")) {
            e.preventDefault();
            if (location.pathname !== "/") {
                navigate("/" + href);
            } else {
                const element = document.getElementById(href.substring(1));
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    }

    return (
        <nav className='sticky top-0 z-50 w-full bg-[#FFF4E6]/95 backdrop-blur-md border-b border-primary/10 shadow-sm'>
            <div className='max-w-7xl mx-auto px-5 md:px-10 py-3 flex items-center justify-between'>
                {/* Logo Section */}
                <Link to="/" className='flex-shrink-0 transition-transform hover:scale-105 duration-300'>
                    <img className='w-24 md:w-32' src="/images/logo.png" alt="Wedding Logo" />
                </Link>

                {/* Desktop Navigation Links */}
                {userInfo && <div className='hidden md:flex items-center gap-10 font-quicksand'>
                    {navOptions.map((option, index) => (
                        <a
                            key={index}
                            href={option.href}
                            onClick={(e) => handleNavClick(e, option.href)}
                            className='text-sm font-bold text-gray-700 hover:text-primary transition-all duration-300 relative group'
                        >
                            {option.name}
                            <span className='absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full' />
                        </a>
                    ))}
                </div>}

                {/* Desktop Action Button */}
                {!userInfo ? <div>
                    <button
                        onClick={scrollToLogin}
                        className='hidden md:block rounded-full border-2 border-primary px-8 py-2 text-sm text-primary font-bold hover:bg-primary hover:text-white transition-all duration-500 shadow-sm active:scale-95'
                    >
                        Get Email Code
                    </button>
                </div> : <div className='w-[105px] hidden md:flex' />}

                {/* Mobile Menu Button */}
                <button
                    aria-label="Toggle Menu"
                    className='md:hidden p-2 text-primary focus:outline-none transition-colors hover:bg-primary/5 rounded-full'
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} className='animate-in spin-in-90 duration-300' /> : <Menu size={28} className='animate-in fade-in duration-300' />}
                </button>
            </div>

            {/* Mobile Navigation Overlay */}
            <div className={`h-screen md:hidden absolute top-full left-0 w-full bg-[#FFF4E6] border-b border-primary/20 shadow-2xl transition-all duration-500 ease-in-out ${isOpen ? 'opacity-100 translate-y-0 translate-x-0 visible' : 'opacity-0 -translate-y-5 -translate-x-full invisible'}`}>
                <div className='flex flex-col items-center justify-center h-[80%] gap-8 py-12 w-full'>
                    {userInfo && navOptions.map((option, index) => (
                        <a
                            key={index}
                            href={option.href}
                            onClick={(e) => handleNavClick(e, option.href)}
                            className='font-secondary text-3xl text-gray-800 hover:text-primary transition-transform hover:scale-110 active:scale-90 duration-300'
                        >
                            {option.name}
                        </a>
                    ))}
                    {!userInfo && <div className='flex items-center justify-center w-full pt-4'>
                        <button
                            onClick={scrollToLogin}
                            className='w-[90%] rounded-full bg-primary text-[#FBF8F1] py-4 text-sm font-bold shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98]'
                        >
                            Get Email Code
                        </button>
                    </div>}
                </div>

                {/* Decorative Bottom Line for Mobile Menu */}
                <div className='flex justify-center pb-6 opacity-30'>
                    <span className='text-2xl text-primary'>❦</span>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
