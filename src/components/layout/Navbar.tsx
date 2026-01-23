import { useState, useEffect } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Certificates', href: '#certificates' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <a href="#" className="font-display text-2xl font-bold tracking-tighter text-white">
                    SC <span className="text-accent-cyan">.</span>
                </a>

                <div className="hidden md:flex gap-8 items-center">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-text-secondary hover:text-accent-cyan transition-colors uppercase tracking-widest"
                        >
                            {link.name}
                        </a>
                    ))}
                    <button className="px-6 py-2 border border-accent-cyan/30 text-accent-cyan text-sm font-bold uppercase tracking-wider hover:bg-accent-cyan/10 transition-all">
                        Resume
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
