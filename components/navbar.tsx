"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "py-4 bg-white/10 backdrop-blur-md shadow-sm border-b border-white/10"
                : "py-6 bg-transparent"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <span className="text-white font-bold text-xl font-['Space_Grotesk']">MC</span>
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                        MONEY COLAB
                    </span>
                </div>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-8">
                    <a
                        href="#home"
                        onClick={(e) => scrollToSection(e, 'home')}
                        className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors relative group"
                    >
                        HOME
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
                    </a>
                    <a
                        href="#how-it-works"
                        onClick={(e) => scrollToSection(e, 'how-it-works')}
                        className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors relative group"
                    >
                        HOW IT WORKS
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
                    </a>
                    <a
                        href="#about"
                        onClick={(e) => scrollToSection(e, 'about')}
                        className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors relative group"
                    >
                        ABOUT US
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
                    </a>
                </div>

                {/* Contact Button */}
                <a
                    href="#contact"
                    onClick={(e) => scrollToSection(e, 'contact')}
                    className="hidden md:block px-6 py-2.5 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-gray-900/20 transform hover:-translate-y-0.5 transition-all duration-300"
                >
                    CONTACT US
                </a>

                {/* Mobile Menu Button (Simple placeholder) */}
                <button className="md:hidden text-gray-800">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                    </svg>
                </button>
            </div>
        </nav>
    );
}
