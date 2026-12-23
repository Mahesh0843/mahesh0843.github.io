import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';
import { featured, latest, more } from '../data/projects';

const Projects = () => (
    <section id="projects" className="py-20 bg-black/90 web-bg">
        <div className="max-w-6xl mx-auto px-4">
            <SectionHeading>Projects</SectionHeading>

            <h3 className="text-xl font-semibold mb-6 text-white">Latest work</h3>
            <div className="grid gap-6">
                {featured.map((project) => (
                    <ProjectCard key={project.title} project={project} wide />
                ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {latest.map((project, index) => (
                    <ProjectCard key={project.title} project={project} index={index % 2} />
                ))}
            </div>

            <h3 className="text-xl font-semibold mt-16 mb-6 text-white">More projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {more.map((project, index) => (
                    <ProjectCard key={project.title} project={project} index={index % 2} />
                ))}
            </div>
        </div>
    </section>
);

export default Projects;
