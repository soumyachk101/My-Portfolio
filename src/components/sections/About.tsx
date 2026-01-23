import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

const StatCounter = ({ value, label, suffix = '' }: { value: number, label: string, suffix?: string }) => {
    const [count, setCount] = useState(0);
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

    useEffect(() => {
        if (inView) {
            const duration = 2000; // 2s
            const steps = 60;
            const interval = duration / steps;
            const stepValue = value / steps;

            let current = 0;
            const timer = setInterval(() => {
                current += stepValue;
                if (current >= value) {
                    setCount(value);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(current));
                }
            }, interval);

            return () => clearInterval(timer);
        }
    }, [inView, value]);

    return (
        <div ref={ref} className="text-center md:text-left">
            <div className="text-4xl md:text-5xl font-bold text-accent-cyan font-display mb-2 drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]">
                {count}{suffix}
            </div>
            <div className="text-sm text-text-secondary uppercase tracking-wider">{label}</div>
        </div>
    );
};

const About = () => {
    return (
        <section id="about" className="min-h-screen py-20 px-6 bg-secondary flex items-center relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/30 -skew-x-12 hidden md:block border-l border-white/5"></div>

            <div className="container mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
                {/* Profile Image Column */}
                <div className="w-full md:w-1/3">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative aspect-[3/4] group"
                    >
                        {/* Image Frame */}
                        <div className="absolute inset-0 border-2 border-accent-cyan/30 rounded-lg transform translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
                        <div className="absolute inset-0 bg-accent-cyan/10 rounded-lg transform -translate-x-2 -translate-y-2"></div>

                        <div className="relative h-full w-full bg-primary overflow-hidden rounded-lg grayscale hover:grayscale-0 transition-all duration-700">
                            <img src="/Logo/Logo.jpg" alt="Soumya Chakraborty" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-accent-cyan/20 mix-blend-overlay"></div>
                        </div>
                    </motion.div>
                </div>

                {/* Content Column */}
                <div className="w-full md:w-2/3">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-accent-cyan font-mono text-sm tracking-widest mb-4"
                    >
                        // 01. CHAR_PROFILE_INIT
                    </motion.h2>

                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl md:text-5xl font-display font-bold text-white mb-8"
                    >
                        Developer & <span className="text-stroke-cyan">Creative</span>
                    </motion.h3>

                    <div className="space-y-6 text-text-secondary leading-relaxed mb-12">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            I am a 2nd Year B.Tech CSE student at NSHM Knowledge Campus Durgapur with a passion for building immersive digital experiences.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                        >
                            My approach combines clean, efficient code with cinematic design principles. I believe web interfaces should not just be functional but memorable.
                        </motion.p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
                        <StatCounter value={12} label="Projects" suffix="+" />
                        <StatCounter value={10} label="Languages" suffix="+" />
                        <StatCounter value={2} label="Years Exp." />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
