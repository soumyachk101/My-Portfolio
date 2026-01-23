import { motion } from 'framer-motion';

const ExperienceItem = ({ role, company, period, desc, index }: { role: string, company: string, period: string, desc: string, index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex flex-col md:flex-row gap-4 md:gap-10 border-l-2 border-white/10 pl-8 relative pb-12 last:pb-0"
        >
            {/* Timeline Dot */}
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-accent-cyan box-content"></div>

            <div className="md:w-1/3">
                <h4 className="text-xl font-bold text-white">{role}</h4>
                <div className="text-accent-cyan font-mono text-sm mb-1">{company}</div>
                <div className="text-text-secondary text-xs uppercase tracking-widest">{period}</div>
            </div>

            <div className="md:w-2/3">
                <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
            </div>
        </motion.div>
    );
};

const Experience = () => {
    const experiences = [
        {
            role: "Full Stack Developer Intern",
            company: "Internshala",
            period: "Nov 2025 - Present",
            desc: "Developing scalable web applications using the MERN stack. Optimizing database queries and implementing secure authentication flows."
        },
        {
            role: "Machine Learning Intern",
            company: "LetsGrowMore",
            period: "Oct 2025 - Nov 2025",
            desc: "Built predictive models for data analysis tasks. Utilized Python, Pandas, and Scikit-learn to process large datasets and visualize trends."
        },
        {
            role: "Web Development Intern",
            company: "Oasis Infobyte",
            period: "Sep 2025 - Oct 2025",
            desc: "Created responsive landing pages and interactive frontend components. Improved site performance by 30% through code optimization."
        },
        {
            role: "Software Engineering Intern",
            company: "Bharat Intern",
            period: "Aug 2025 - Sep 2025",
            desc: "Collaborated on backend API development using Node.js. Implemented RESTful services and integrated third-party APIs."
        },
        {
            role: "Python Developer Intern",
            company: "CodeClause",
            period: "Jul 2025 - Aug 2025",
            desc: "Automated data scraping tasks and built utility scripts. Enhanced application logic for internal tools using Python."
        },
        {
            role: "Frontend Developer Intern",
            company: "Octanet",
            period: "Jun 2025 - Jul 2025",
            desc: "Designed and implemented modern UI/UX interfaces. Worked with React to create dynamic single-page applications."
        },
        {
            role: "App Development Intern",
            company: "Sync Intern",
            period: "May 2025 - Jun 2025",
            desc: "Assisted in the development of a cross-platform mobile app using React Native. Fixed bugs and improved UI consistency."
        },
        {
            role: "Cyber Security Intern",
            company: "TechnoHacks",
            period: "Apr 2025 - May 2025",
            desc: "Conducted vulnerability assessments and penetration testing. Analyzed network traffic and implemented security protocols."
        }
    ];

    return (
        <section id="experience" className="min-h-screen py-20 bg-secondary relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
                        Professional <span className="text-accent-amber">Journey</span>
                    </h2>
                    <p className="text-text-secondary text-lg max-w-xl">
                        Gaining diverse industry experience through extensive internships.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {experiences.map((exp, index) => (
                        <ExperienceItem key={index} {...exp} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
