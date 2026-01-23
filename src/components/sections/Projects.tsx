import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const ProjectCard = ({ title, desc, tags, image, link }: { title: string, desc: string, tags: string[], image: string, link: string }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative h-[450px] w-full md:w-[350px] rounded-2xl bg-secondary border border-white/10 group cursor-pointer overflow-hidden"
        >
            <div
                style={{
                    transform: "translateZ(50px)",
                    backgroundImage: image ? `url(${image})` : undefined
                }}
                className="absolute inset-0 z-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500"

            >
                {/* Placeholder gradient instead of image for now/image overlay */}
                <div className="w-full h-full bg-gradient-to-t from-black via-black/80 to-transparent"></div>
            </div>

            <div
                style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }}
                className="absolute inset-0 p-8 flex flex-col justify-end z-10"
            >
                <div className="font-display text-3xl font-bold text-white mb-3 group-hover:text-accent-cyan transition-colors leading-tight">{title}</div>
                <p className="text-sm text-text-secondary mb-6 line-clamp-3 leading-relaxed">{desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                    {tags.map(tag => (
                        <span key={tag} className="px-3 py-1 text-xs font-mono font-medium border border-white/20 text-white rounded-full bg-white/5 backdrop-blur-sm">
                            {tag}
                        </span>
                    ))}
                </div>
                <div className="flex gap-4">
                    <a href={link} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-accent-cyan text-black font-bold text-xs uppercase tracking-widest rounded hover:bg-white transition-colors">View Demo</a>
                    <button className="px-4 py-2 border border-white/30 text-white font-bold text-xs uppercase tracking-widest rounded hover:bg-white/10 transition-colors">GitHub</button>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const projects = [
        {
            title: "Advanced Disease Prediction AI",
            desc: "A machine learning system achieving 98% accuracy in early diagnosis using medical imaging data. Built with Python, TensorFlow, and Flask API.",
            tags: ["Python", "TensorFlow", "Flask", "React"],
            image: "", // Placeholder
            link: "#"
        },
        {
            title: "Decentralized Voting System",
            desc: "Secure, transparent blockchain-based voting application using Ethereum smart contracts to prevent fraud and ensure immutable records.",
            tags: ["Solidity", "Ethereum", "React", "Web3.js"],
            image: "",
            link: "#"
        },
        {
            title: "Real-Time Collaboration Suite",
            desc: "Full-stack SaaS platform featuring live code editing, video conferencing, and chat using WebSockets for ultra-low latency.",
            tags: ["MERN Stack", "Socket.io", "WebRTC", "Redis"],
            image: "",
            link: "#"
        },
        {
            title: "AlgoTrading Bot",
            desc: "Automated high-frequency trading bot analyzing market trends with technical indicators to execute profitable trades via API.",
            tags: ["Python", "Pandas", "Binance API", "Docker"],
            image: "",
            link: "#"
        },
        {
            title: "Cloud-Native E-Commerce",
            desc: "Scalable microservices architecture for high-volume retail, featuring containerized deployment and automated CI/CD pipelines.",
            tags: ["Go", "Kubernetes", "gRPC", "Next.js"],
            image: "",
            link: "#"
        },
    ];

    return (
        <section id="projects" className="min-h-screen py-20 bg-primary relative overflow-hidden flex flex-col justify-center">
            {/* Background Elements */}
            <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-accent-amber/10 rounded-full blur-[100px]"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
                        Major <span className="text-accent-cyan">Projects</span>
                    </h2>
                    <p className="text-text-secondary text-lg max-w-xl">
                        Solving complex problems with cutting-edge technology.
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-8 perspective-1000">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
