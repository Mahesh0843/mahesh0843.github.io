import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const About = () => {
    return (
        <section id="about" className="py-20 bg-black/95 web-bg relative">
            <div className="container mx-auto px-4 relative z-10">
                <SectionHeading>About Me</SectionHeading>

                <motion.div 
                    className="max-w-3xl mx-auto grid grid-cols-1 gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    {/* Professional Section */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-red-500/10 hover:border-red-500/30 transition-all duration-300">
                        <h3 className="text-xl font-semibold mb-4 text-red-500">Professional Journey</h3>
                        <div className="space-y-4 text-gray-300">
                            <p className="hover:text-red-400 transition-colors duration-300">
                                I&rsquo;m a software developer (B.Tech, 2025 batch) who likes taking an idea all the way to a working product. Java is my first choice, and I also work with JavaScript, TypeScript, Python and Kotlin, with SQL and MongoDB for data.
                            </p>
                            
                            <p className="hover:text-red-400 transition-colors duration-300">
                                My biggest project right now is Okalife, a care app for patients and the family looking after them. It has a Spring Boot and PostgreSQL backend, and a React app for web and Android. I&rsquo;ve also built Paisora AI, which turns bank SMS into a private spending ledger, StepLock, which keeps your phone locked until you walk, and AutoKYC, where a team of AI agents handles identity checks.
                            </p>

                            <p className="hover:text-red-400 transition-colors duration-300">
                                I&rsquo;ve solved over 400 problems on LeetCode and keep up regular DSA practice. I&rsquo;m now looking for a software development role where I can build things people use every day.
                            </p>
                        </div>
                    </div>

                    {/* Personal Growth Section */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-red-500/10 hover:border-red-500/30 transition-all duration-300">
                        <h3 className="text-xl font-semibold mb-4 text-red-500">Beyond Code</h3>
                        <div className="space-y-4 text-gray-300">
                            <p className="hover:text-red-400 transition-colors duration-300">
                                I learn best by jumping in. My rule is &ldquo;Just Do It&rdquo;: pick something a little too hard, start, and work it out along the way. My projects tend to begin with everyday problems, like keeping track of spending or walking more.
                            </p>

                            <p className="hover:text-red-400 transition-colors duration-300">
                                Away from the keyboard, I enjoy photography and meeting people from different backgrounds. Photography trains me to notice details, and those conversations have made me a better communicator.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;