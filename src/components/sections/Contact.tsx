import { motion } from 'framer-motion';

const TerminalInput = ({ label, type = "text", placeholder }: { label: string, type?: string, placeholder?: string }) => {
    return (
        <div className="mb-4">
            <label className="block text-accent-cyan font-mono text-sm mb-2">{label}</label>
            <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-accent-amber font-mono">{'>'}</span>
                <input
                    type={type}
                    className="w-full bg-black/50 border border-white/20 rounded-md py-3 pl-8 pr-4 text-white font-mono focus:outline-none focus:border-accent-cyan transition-colors"
                    placeholder={placeholder}
                />
            </div>
        </div>
    );
};

const Contact = () => {
    return (
        <section id="contact" className="min-h-screen py-20 bg-secondary relative flex items-center justify-center">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-[#0c0c0c] border border-white/10 rounded-xl overflow-hidden shadow-2xl"
                >
                    {/* Terminal Header */}
                    <div className="bg-[#1a1a1a] px-4 py-2 border-b border-white/5 flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <div className="ml-4 text-xs text-text-secondary font-mono">contact_me.exe</div>
                    </div>

                    <div className="p-8 md:p-12">
                        <div className="grid md:grid-cols-2 gap-12">
                            {/* Contact Info */}
                            <div>
                                <div className="mb-6">
                                    <img src="/Logo/contact_logo.png" alt="Logo" className="w-24 h-24 rounded-full border-2 border-accent-cyan shadow-[0_0_15px_rgba(0,212,255,0.3)]" />
                                </div>
                                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">Initialize Contact</h2>
                                <p className="text-text-secondary font-mono text-sm mb-8">System ready. Awaiting user input...</p>

                                <div className="space-y-6 mb-8 md:mb-0">
                                    <div className="bg-black/30 border border-white/10 p-4 rounded-lg">
                                        <div className="text-accent-cyan font-mono text-xs mb-1">VAR_EMAIL</div>
                                        <a href="mailto:soumyachk1@gmail.com" className="text-white font-mono hover:text-accent-cyan transition-colors break-all">soumyachk1@gmail.com</a>
                                    </div>
                                    <div className="bg-black/30 border border-white/10 p-4 rounded-lg">
                                        <div className="text-accent-cyan font-mono text-xs mb-1">VAR_PHONE</div>
                                        <a href="tel:+919083490037" className="text-white font-mono hover:text-accent-cyan transition-colors break-all">+91 9083490037</a>
                                    </div>
                                    <div className="bg-black/30 border border-white/10 p-4 rounded-lg">
                                        <div className="text-accent-cyan font-mono text-xs mb-1">VAR_GITHUB</div>
                                        <a href="https://github.com/soumyachk101/soumyachk101" target="_blank" rel="noopener noreferrer" className="text-white font-mono hover:text-accent-cyan transition-colors break-all">github.com/soumyachk101</a>
                                    </div>
                                    <div className="bg-black/30 border border-white/10 p-4 rounded-lg">
                                        <div className="text-accent-cyan font-mono text-xs mb-1">VAR_LINKEDIN</div>
                                        <a href="https://www.linkedin.com/in/soumya-chakraborty-102b24399?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="text-white font-mono hover:text-accent-cyan transition-colors break-all">linkedin.com/in/soumya-chakraborty</a>
                                    </div>

                                    <div className="pt-4">
                                        <div className="text-text-secondary font-mono text-xs mb-2">STATUS_LOG:</div>
                                        <div className="font-mono text-xs text-green-500">{'>'} Connection established</div>
                                        <div className="font-mono text-xs text-green-500">{'>'} Channels open</div>
                                        <div className="font-mono text-xs text-green-500 animate-pulse">{'>'} Waiting for transmission...</div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div>
                                <form>
                                    <TerminalInput label="USER_ID (Name)" placeholder="Enter your name" />
                                    <TerminalInput label="COMM_LINK (Email)" type="email" placeholder="Enter your email" />

                                    <div className="mb-6">
                                        <label className="block text-accent-cyan font-mono text-sm mb-2">MESSAGE_DATA</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-4 text-accent-amber font-mono">{'>'}</span>
                                            <textarea
                                                rows={5}
                                                className="w-full bg-black/50 border border-white/20 rounded-md py-3 pl-8 pr-4 text-white font-mono focus:outline-none focus:border-accent-cyan transition-colors"
                                                placeholder="Type your message..."
                                            ></textarea>
                                        </div>
                                    </div>

                                    <button className="w-full bg-accent-cyan/10 border border-accent-cyan text-accent-cyan font-mono py-3 font-bold hover:bg-accent-cyan hover:text-black transition-all uppercase tracking-widest flex items-center justify-center gap-2 group">
                                        <span className="animate-pulse">_</span> EXECUTE_SEND
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
