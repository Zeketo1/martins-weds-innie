import React from 'react'
import { FaInstagram, FaFacebookF, FaPinterestP } from "react-icons/fa";
import { useAuth } from '@/context/auth-context'

const Footer = () => {
    const quickLinks = [
        { name: "Our Story", href: "#story" },
        { name: "Schedule", href: "#schedule" },
        { name: "Venue", href: "#venue" },
        { name: "Information", href: "#services" }
    ]

    const { userInfo } = useAuth()

    return (
        <footer className="w-full bg-[#FFF4E6] pt-20 pb-10 px-5 md:px-10 flex flex-col items-center overflow-hidden relative border-t border-primary/5">
            {/* Background Floral Accents */}
            <img src="/images/flower.png" alt="" className="absolute -top-10 -right-10 w-auto h-48 opacity-10 pointer-events-none" />
            <img src="/images/flower3.png" alt="" className="absolute -bottom-10 -left-10 w-auto h-48 opacity-10 pointer-events-none rotate-180" />

            <div className="max-w-7xl w-full flex flex-col items-center gap-12 z-10">
                {/* Logo Section */}
                <div className="flex flex-col items-center gap-4">
                    <img src="/images/logo.png" alt="Martins & Innie Logo" className="w-32 md:w-40" />
                    <div className="w-12 h-px bg-primary/20" />
                    <p className="font-primary text-2xl text-primary">Martins & Innie</p>
                </div>

                {/* Main Content Grid */}
                {userInfo && <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full text-center">
                    {/* Date & Location */}
                    <div className="flex flex-col gap-3 items-center md:items-start text-center md:text-left">
                        <h5 className="font-secondary text-xl text-primary">When & Where</h5>
                        <div className="flex flex-col gap-1">
                            <p className="font-tertiary2 text-gray-700">November 15, 2024</p>
                            <p className="font-tertiary2 text-gray-500 text-sm">Royal Berkshire, UK</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex flex-col gap-4 items-center">
                        <h5 className="font-secondary text-xl text-primary">Quick Links</h5>
                        <div className="flex flex-wrap justify-center gap-6">
                            {quickLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    className="font-tertiary2 text-gray-600 hover:text-primary transition-colors text-sm uppercase tracking-widest"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Socials */}
                    <div className="flex flex-col gap-4 items-center md:items-end text-center md:text-right">
                        <h5 className="font-secondary text-xl text-primary">Share The Love</h5>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                                <FaInstagram />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                                <FaFacebookF />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                                <FaPinterestP />
                            </a>
                        </div>
                        <p className="text-xs text-gray-400 font-tertiary2">#MartinsWedsInnie</p>
                    </div>
                </div>}

                {/* Final Quote/Message */}
                <div className="flex flex-col items-center gap-6 py-8 border-t border-primary/5 w-full">
                    <span className="text-primary/20 text-4xl">❦</span>
                    <p className="font-secondary text-2xl md:text-3xl text-primary/60 italic text-center max-w-2xl px-4">
                        "And so the adventure begins..."
                    </p>
                </div>

                {/* Copyright */}
                <div className="flex flex-col items-center gap-2">
                    <p className="font-tertiary2 text-gray-400 text-xs text-center">
                        © 2024 Martins & Innie Wedding. All rights reserved.
                    </p>
                    <p className="font-tertiary2 text-gray-400 text-[10px] uppercase tracking-tighter opacity-70">
                        Made with ❤️ for a lifetime of happiness
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer