import { motion, useReducedMotion } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import heroImage from '../assets/hero.webp';
import CornerWeb from './CornerWeb';
import SpiderSense from './SpiderSense';

const ROLES = [
    'Web Developer',
    'Java Developer',
    'NodeJS Developer',
    'Android Developer',
    'AI Agent Builder',
];

const Hero = () => {
    const reduceMotion = useReducedMotion();

    return (
        <section id="home" className="min-h-[85vh] flex items-center justify-center web-bg relative overflow-hidden px-4 pt-24 pb-16 md:pt-16">
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/40 z-0"></div>
            <CornerWeb />

            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-6xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center gap-12 relative z-10"
            >
                {/* Left Text Section */}
                <div className="text-center md:text-left md:w-2/3">
                    <h1
                        className="font-bangers tracking-wide text-5xl md:text-6xl lg:text-8xl mb-6 min-h-[2em] flex items-end justify-center md:justify-start text-red-500 text-shadow-red"
                        aria-label={ROLES.join(', ')}
                    >
                        {reduceMotion ? (
                            <span aria-hidden="true">{ROLES[0]}</span>
                        ) : (
                            <span aria-hidden="true">
                                <Typewriter
                                    options={{
                                        strings: ROLES,
                                        autoStart: true,
                                        loop: true,
                                        deleteSpeed: 50,
                                        delay: 80,
                                    }}
                                />
                            </span>
                        )}
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 mb-8">
                        With great power comes great responsibility
                    </p>
                    <blockquote className="text-lg text-spider-pink font-comic font-bold border-l-4 border-spider-cyan pl-4 my-6 text-left">
                        &ldquo;People don&rsquo;t care about what you say, they care about what you build.&rdquo;
                    </blockquote>
                    <a href="#projects" className="spidey-button">
                        View My Work
                    </a>
                </div>

                {/* Right Image Section */}
                <motion.div
                    className="md:w-1/3 flex justify-center items-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="hero-portrait">
                        <SpiderSense />
                        <img
                            src={heroImage}
                            alt="Mahesh Chandra Singuluri"
                            className="w-44 md:w-64 h-44 md:h-64 object-cover object-center rounded-full border-4 border-red-600"
                        />
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
