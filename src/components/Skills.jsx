import { motion } from 'framer-motion';
import { FaJava } from "react-icons/fa";
import { SiExpo, SiFastapi, SiJetpackcompose, SiSpringboot, SiStreamlit } from "react-icons/si";
import {
    IconBrandJavascript,
    IconBrandPython,
    IconBrandHtml5,
    IconBrandCss3,
    IconBrandNodejs,
    IconDatabase,
    IconBrandMongodb,
    IconSql as IconBrandMysql,
    IconApi,
    IconBrandGit,
    IconCode,
    IconBrandKotlin,
    IconBrandReact,
    IconBrandReactNative,
    IconBrandTypescript,
    IconFileSearch,
    IconSparkles,
    IconTopologyStar3,
} from '@tabler/icons-react';
import SectionHeading from './SectionHeading';

const Skills = () => {
    const skillCategories = [
        {
            title: "Programming Languages",
            skills: [
                { name: "Java", icon: <FaJava className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "Python", icon: <IconBrandPython className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "JavaScript", icon: <IconBrandJavascript className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "TypeScript", icon: <IconBrandTypescript className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "Kotlin", icon: <IconBrandKotlin className="w-8 h-8 shrink-0 text-red-500" /> },
            ]
        },
        {
            title: "AI & Agents",
            skills: [
                { name: "LangGraph", icon: <IconTopologyStar3 className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "Gemini API", icon: <IconSparkles className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "RAG & Vector Search", icon: <IconFileSearch className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "Streamlit", icon: <SiStreamlit className="w-8 h-8 shrink-0 text-red-500" /> },
            ]
        },
        {
            title: "Web Development",
            skills: [
                { name: "HTML", icon: <IconBrandHtml5 className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "CSS", icon: <IconBrandCss3 className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "React", icon: <IconBrandReact className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "JSP & Servlets", icon: <IconCode className="w-8 h-8 shrink-0 text-red-500" /> },
            ]
        },
        {
            title: "Mobile",
            skills: [
                { name: "Jetpack Compose", icon: <SiJetpackcompose className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "React Native", icon: <IconBrandReactNative className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "Expo", icon: <SiExpo className="w-8 h-8 shrink-0 text-red-500" /> },
            ]
        },
        {
            title: "Backend Technologies",
            skills: [
                { name: "Node.js", icon: <IconBrandNodejs className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "Spring Boot", icon: <SiSpringboot className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "FastAPI", icon: <SiFastapi className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "RESTful APIs", icon: <IconApi className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "JDBC", icon: <IconDatabase className="w-8 h-8 shrink-0 text-red-500" /> },
            ]
        },
        {
            title: "Databases & Tools",
            skills: [
                { name: "MySQL", icon: <IconBrandMysql className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "MongoDB", icon: <IconBrandMongodb className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "GitHub", icon: <IconBrandGit className="w-8 h-8 shrink-0 text-red-500" /> },
                { name: "Agile Development", icon: <IconCode className="w-8 h-8 shrink-0 text-red-500" /> },
            ]
        },
    ];

    return (
        <section id="skills" className="py-20 bg-black/95">
            <div className="max-w-6xl mx-auto px-4">
                <SectionHeading>{"Skills & Technologies"}</SectionHeading>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-red-500/10 hover:border-red-500/30 transition-all duration-300"
                        >
                            <h3 className="text-xl font-semibold mb-4 text-red-500">
                                {category.title}
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                {category.skills.map((skill) => (
                                    <motion.div
                                        key={skill.name}
                                        whileHover={{ scale: 1.05 }}
                                        className="flex items-center gap-2 text-gray-300"
                                    >
                                        {skill.icon}
                                        <span>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;