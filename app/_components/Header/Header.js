'use client'

import { useState, useEffect } from "react"
import HeaderLogo from "./HeaderLogo"
import Navigation from "./Navigation"

function Header({ session }) {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            suppressHydrationWarning
            className={`flex justify-between items-center 
            sm:px-8 px-4 py-6
            sticky top-0 z-50 transition-all duration-300
            ${isScrolled
                    ? 'bg-[var(--color-primary)]/85 backdrop-blur-md shadow-xs'
                    : ''}`}>
            <HeaderLogo />
            <Navigation session={session} />
        </header>
    )
}

export default Header
