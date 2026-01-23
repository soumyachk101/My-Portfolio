import { motion } from 'framer-motion';

const SkillBar = ({ name, level, color = "bg-accent-cyan" }: { name: string, level: number, color?: string }) => {
    return (
        <div className="mb-6">
            <div className="flex justify-between mb-2">
                <span className="text-white font-mono text-sm">{name}</span>
                <span className="text-accent-cyan font-mono text-xs">{level}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${color} shadow-[0_0_10px_currentColor]`}
                />
            </div>
        </div>
    );
};

const LanguageWave = ({ name, fluency }: { name: string, fluency: string }) => {
    return (
        <div className="bg-secondary/50 border border-white/10 p-6 rounded-lg flex items-center justify-between group hover:border-accent-amber/50 transition-colors">
            <div>
                <h4 className="text-white font-bold">{name}</h4>
                <p className="text-text-secondary text-sm">{fluency}</p>
            </div>
            <div className="flex gap-1 items-end h-8">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{ height: [10, 20, 10] }}
                        transition={{
                            duration: 0.5 + Math.random() * 0.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.1
                        }}
                        className="w-1 bg-accent-amber rounded-full opacity-50 group-hover:opacity-100"
                    />
                ))}
            </div>
        </div>
    );
};

const Knowledge = () => {
    return (
        <section id="knowledge" className="min-h-screen py-20 bg-secondary flex items-center justify-center">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Programming Languages */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl font-display font-bold text-white mb-8 flex items-center gap-2"
                        >
                            <span className="text-accent-cyan">#</span> Code_Proficiency
                        </motion.h2>

                        <SkillBar name="Python" level={95} />
                        <SkillBar name="JavaScript / TypeScript" level={90} color="bg-accent-amber" />
                        <SkillBar name="C++ / Java" level={80} />
                        <SkillBar name="React / Next.js" level={88} color="bg-accent-amber" />
                        <SkillBar name="SQL / NoSQL" level={85} />
                    </div>

                    {/* Native Languages */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl font-display font-bold text-white mb-8 flex items-center gap-2"
                        >
                            <span className="text-accent-amber">#</span> Human_Languages
                        </motion.h2>

                        <div className="space-y-4">
                            <LanguageWave name="Bengali" fluency="Native / Mother Tongue" />
                            <LanguageWave name="English" fluency="Professional Working Proficiency" />
                            <LanguageWave name="Hindi" fluency="Full Professional Proficiency" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Knowledge;
