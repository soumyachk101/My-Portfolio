import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { motion } from 'framer-motion';
// import ParticlesBackground from '../ui/ParticlesBackground';

const Hero = () => {
    const el = useRef(null);

    useEffect(() => {
        const typed = new Typed(el.current, {
            strings: ['Crafting Code with Precision', 'Engineering Digital Experiences', 'Building the Future with React'],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            cursorChar: '_',
        });

        return () => {
            typed.destroy();
        };
    }, []);

    return (
        <section id="hero" className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-primary">
            {/* <ParticlesBackground /> */}

            <div className="z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-6"
                >
                    {/* Logo Placeholder */}
                    <div className="w-24 h-24 mx-auto mb-8 border-2 border-accent-cyan rounded-full flex items-center justify-center relative shadow-[0_0_20px_rgba(0,212,255,0.5)]">
                        <span className="font-display text-4xl font-bold text-white">SC</span>
                    </div>
                </motion.div>

                <h1 className="font-display text-3xl md:text-7xl font-bold text-white mb-4 tracking-tight glitch-text">
                    SOUMYA CHAKRABORTY
                </h1>

                <div className="text-xl md:text-2xl text-accent-amber font-mono h-8">
                    <span ref={el}></span>
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-8 text-text-secondary text-sm md:text-base max-w-lg mx-auto"
                >
                    2nd Year B.Tech CSE | NSHM Knowledge Campus Durgapur
                </motion.p>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-accent-cyan rounded-full mt-2 animate-pulse"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
