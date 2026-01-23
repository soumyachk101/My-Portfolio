import { motion } from 'framer-motion';

interface SkillNodeProps {
    name: string;
    level: number;
    x: string;
    y: string;
    delay: number;
    color?: string;
}

const SkillNode = ({ name, level, x, y, delay, color = 'text-accent-cyan' }: SkillNodeProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5, type: 'spring' }}
            className={`absolute flex flex-col items-center justify-center p-2 md:p-4 rounded-full border border-white/10 bg-secondary/80 backdrop-blur-sm z-10 hover:border-accent-cyan/50 transition-colors shadow-[0_0_15px_rgba(0,0,0,0.5)] transform -translate-x-1/2 -translate-y-1/2`}
            style={{ left: x, top: y }}
        >
            <div className={`font-bold ${color} text-sm md:text-xl mb-1`}>{name}</div>
            <div className="text-[10px] md:text-xs text-text-secondary">{level}%</div>

            {/* Circular Progress (simplified CSS border) */}
            <div className={`absolute inset-0 rounded-full border-2 border-transparent border-t-${color.replace('text-', '')}/50 w-full h-full animate-spin-slow`}></div>
        </motion.div>
    );
};

const Skills = () => {
    return (
        <section id="skills" className="min-h-screen py-20 bg-primary relative overflow-hidden flex items-center justify-center">
            <div className="container mx-auto px-6 h-[800px] relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 relative z-20"
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
                        Technical <span className="text-accent-amber">Network</span>
                    </h2>
                    <p className="text-text-secondary">Explore the interconnected technologies I specialize in.</p>
                </motion.div>

                {/* Network Graph Container */}
                <div className="relative w-full h-[600px] border border-white/5 bg-white/5 rounded-2xl backdrop-blur-sm overflow-hidden">
                    <div className="absolute inset-0 bg-grid-white/[0.05]"></div>

                    {/* Central Hub */}
                    <SkillNode name="Python" level={95} x="50%" y="50%" delay={0.2} />

                    {/* Primary Satellites */}
                    <SkillNode name="React" level={90} x="30%" y="30%" delay={0.4} />
                    <SkillNode name="Node.js" level={85} x="70%" y="30%" delay={0.4} />
                    <SkillNode name="Django" level={88} x="50%" y="20%" delay={0.4} color="text-accent-amber" />

                    {/* Secondary Satellites */}
                    <SkillNode name="JavaScript" level={90} x="20%" y="60%" delay={0.6} color="text-accent-amber" />
                    <SkillNode name="TypeScript" level={85} x="80%" y="60%" delay={0.6} />
                    <SkillNode name="C++" level={80} x="40%" y="80%" delay={0.8} />
                    <SkillNode name="Java" level={75} x="60%" y="80%" delay={0.8} />
                </div>
            </div>
        </section>
    );
};

export default Skills;
