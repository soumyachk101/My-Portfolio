import { motion } from 'framer-motion';
import { FaCalendarAlt, FaExternalLinkAlt, FaAward, FaBuilding } from 'react-icons/fa';

// Data Interface
interface Certificate {
    title: string;
    issuer: string;
    date: string;
    skills: string[];
    link: string;
}

// Grouped Data
const certificatesData: Record<string, Certificate[]> = {
    "IBM": [
        { title: "AI Workflow: Business Priorities and Data", issuer: "IBM", date: "2025", skills: ["AI Strategy", "Data Privacy"], link: "/Cirtificates/AI Workflow Business Priorities and Data by IBM.pdf" },
        { title: "AI Workflow: Enterprise Model Deployment", issuer: "IBM", date: "2025", skills: ["MLOps", "Model Serving"], link: "/Cirtificates/AI Workflow Enterprise Model Deployment By IBM.pdf" },
        { title: "AI Workflow: Data Analysis and Hypothesis Testing", issuer: "IBM", date: "2025", skills: ["Statistics", "Data Analysis"], link: "/Cirtificates/AI Workflow_ Data Analysis and Hypothesis Testing By IBM.pdf" },
        { title: "AI Workflow: Feature Engineering and Bias Detection", issuer: "IBM", date: "2025", skills: ["Feature Engineering", "AI Ethics"], link: "/Cirtificates/AI Workflow_ Feature Engineering and Bias Detection By IBM.pdf" },
        { title: "AI Workflow: Machine Learning, Visual Recognition", issuer: "IBM", date: "2025", skills: ["NLP", "Computer Vision"], link: "/Cirtificates/AI Workflow_ Machine Learning, Visual Recognition and NLP By IBM.pdf" },
        { title: "Machine Learning with Python", issuer: "IBM", date: "2025", skills: ["Scikit-learn", "SciPy"], link: "/Cirtificates/Machine Learning with Python By IBM.pdf" },
        { title: "Python for Data Science, AI & Development", issuer: "IBM", date: "2025", skills: ["Python", "Pandas"], link: "/Cirtificates/Python for Data Science, AI & Development By IBM.pdf" },
        { title: "Getting Started with Git and GitHub", issuer: "IBM", date: "2025", skills: ["Git", "Version Control"], link: "/Cirtificates/Getting Started with Git and GitHub by IBM.pdf" },
    ],
    "Meta": [
        { title: "Introduction to Android Mobile Application", issuer: "META", date: "2025", skills: ["Android Studio", "Java/Kotlin"], link: "/Cirtificates/Introduction to Android Mobile Application By META.pdf" },
        { title: "Introduction to Data Analytics", issuer: "META", date: "2025", skills: ["Data Cleaning", "Visualization"], link: "/Cirtificates/Introduction to Data Analytics By META.pdf" },
        { title: "Programming in Python", issuer: "META", date: "2025", skills: ["Python Syntax", "Data Structures"], link: "/Cirtificates/Programming in Python By META.pdf" },
        { title: "Programming with JavaScript", issuer: "META", date: "2025", skills: ["ES6+", "DOM Manipulation"], link: "/Cirtificates/Programming with JavaScript By META.pdf" },
    ],
    "Elite Universities": [
        { title: "Deep Learning for Computer Vision", issuer: "CU Boulder", date: "2025", skills: ["Deep Learning", "CNNs"], link: "/Cirtificates/Deep Learning for Computer Vision By University Of Colorado Boulder.pdf" },
        { title: "Introduction to Computer Vision", issuer: "CU Colorado", date: "2025", skills: ["Image Processing"], link: "/Cirtificates/Introduction to Computer Vision by University of Colorado.pdf" },
        { title: "Cyber Security Fundamentals", issuer: "U of London", date: "2025", skills: ["Network Security", "Risk Mgmt"], link: "/Cirtificates/Cyber Security Fundamentals By University Of London.pdf" },
        { title: "Programming Fundamentals In C", issuer: "Duke University", date: "2025", skills: ["C Language", "Memory Mgmt"], link: "/Cirtificates/Programming Fundamental In C By Duke University.pdf" },
        { title: "English Composition I", issuer: "Duke University", date: "2025", skills: ["Academic Writing"], link: "/Cirtificates/English Composition I By Duke University.pdf" },
        { title: "Programming for Everybody", issuer: "U of Michigan", date: "2025", skills: ["Python Basics"], link: "/Cirtificates/Programming for Everybody by University of Michigan.pdf" },
        { title: "Introduction to Python Programming", issuer: "U Penn", date: "2025", skills: ["Python Fundamentals"], link: "/Cirtificates/Introduction to Python Programming By University of Pennsylvania.pdf" },
    ],
    "Tech Giants (Google/Microsoft)": [
        { title: "Crash Course On Python", issuer: "Google", date: "2025", skills: ["Python Scripting", "Automation"], link: "/Cirtificates/Crash Course On Python By Google.pdf" },
        { title: "Prepare for AZ-204 Solutions", issuer: "Microsoft", date: "2025", skills: ["Azure", "Cloud Development"], link: "/Cirtificates/Prepare for AZ-204 Developing Solutions for by Microsoft.pdf" },
    ]
};

const CertificateCard = ({ cert }: { cert: Certificate }) => (
    <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
        className="group relative bg-[#111] border border-white/5 rounded-xl p-5 hover:border-accent-cyan/30 hover:bg-[#161616] transition-all duration-300 flex flex-col h-full"
    >
        <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-white/5 rounded-lg text-accent-cyan group-hover:bg-accent-cyan/10 transition-colors">
                <FaAward size={20} />
            </div>
            <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="text-gray-500 hover:text-white transition-colors p-1"
                title="View Certificate"
            >
                <FaExternalLinkAlt size={14} />
            </a>
        </div>

        <h3 className="text-white font-bold text-lg leading-snug mb-2 group-hover:text-accent-cyan transition-colors line-clamp-2">
            {cert.title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <FaBuilding size={12} className="text-gray-500" />
            <span>{cert.issuer}</span>
            <span className="text-gray-600">•</span>
            <FaCalendarAlt size={12} className="text-gray-500" />
            <span>{cert.date}</span>
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-4 border-t border-white/5">
            {cert.skills.map((skill, index) => (
                <span key={index} className="text-[10px] font-mono font-medium text-accent-cyan bg-accent-cyan/5 px-2 py-1 rounded border border-accent-cyan/10">
                    {skill}
                </span>
            ))}
        </div>
    </motion.div>
);

const Certificates = () => {
    return (
        <section id="certificates" className="min-h-screen py-24 bg-[#0a0a0a] relative">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                        Professional <span className="text-accent-cyan">Certifications</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Validated expertise across AI, Data Science, and Software Development from world-renowned institutions.
                    </p>
                </motion.div>

                <div className="space-y-16">
                    {Object.entries(certificatesData).map(([provider, certs], index) => (
                        <div key={provider}>
                            {/* Provider Header */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4"
                            >
                                <h3 className="text-2xl font-bold text-white font-display">
                                    {provider}
                                </h3>
                                <span className="text-sm font-mono text-gray-500 bg-white/5 px-2 py-1 rounded">
                                    {certs.length} Credentials
                                </span>
                            </motion.div>

                            {/* Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {certs.map((cert, i) => (
                                    <CertificateCard key={i} cert={cert} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certificates;
