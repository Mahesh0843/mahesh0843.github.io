import { motion } from 'framer-motion';
import { IconBrandGithub, IconExternalLink } from '@tabler/icons-react';
import { buildWeb } from '../lib/web';

const cardWeb = buildWeb({
    cx: 160, cy: 0, r: 158, spokes: 6, rings: 5, from: Math.PI / 2, to: Math.PI,
});

const CardWeb = () => (
    <svg viewBox="0 0 160 160" className="card-web" aria-hidden="true">
        {[...cardWeb.spokePaths, ...cardWeb.ringPaths].map((d, i) => (
            <path key={d} d={d} pathLength="1" style={{ transitionDelay: `${i * 25}ms` }} />
        ))}
    </svg>
);

const isRepo = (url) => url.startsWith('https://github.com/');

const ProjectLink = ({ href, title, secondary }) => {
    const Icon = isRepo(href) ? IconBrandGithub : IconExternalLink;
    const label = isRepo(href) ? 'View code' : 'Open project';
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label}: ${title}`}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-medium text-white transition-colors duration-300 ${
                secondary ? 'border border-white/30 hover:border-white' : 'bg-red-600 hover:bg-red-700'
            }`}
        >
            {label}
            <Icon className="h-4 w-4" aria-hidden="true" />
        </a>
    );
};

const ProjectCard = ({ project, index = 0, wide = false }) => {
    const { title, description, tags, status, image, cover, icon: Icon, link, code } = project;

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: index * 0.08 }}
            className={`project-card group ${wide ? 'lg:grid lg:grid-cols-2' : 'flex flex-col'}`}
        >
            {cover ? (
                <div
                    className="aspect-video lg:aspect-auto flex items-center justify-center gap-4 sm:gap-6 p-6"
                    style={{ backgroundColor: cover.color }}
                >
                    <img src={cover.icon} alt="" className="w-28 sm:w-40 shrink-0" />
                    <div>
                        <p className="text-3xl sm:text-5xl font-bold text-white">{title}</p>
                        <p className="mt-2 text-white/90">{cover.tagline}</p>
                    </div>
                </div>
            ) : image ? (
                <div className={`relative overflow-hidden ${wide ? 'aspect-video lg:aspect-auto bg-[#0c0e1f]' : 'h-44'}`}>
                    <img
                        src={image}
                        alt=""
                        loading="lazy"
                        className={`w-full h-full ${wide ? 'object-contain' : 'object-cover object-top'}`}
                    />
                </div>
            ) : (
                <div className="halftone h-24 flex items-end px-6">
                    <Icon className="h-14 w-14 text-white translate-y-3" stroke={1.5} aria-hidden="true" />
                </div>
            )}
            <CardWeb />

            <div className={`relative flex flex-col flex-1 p-6 ${wide ? 'lg:p-10 lg:justify-center' : ''}`}>
                <h4 className={`font-bangers tracking-wide text-red-400 mb-2 ${wide ? 'text-4xl' : 'text-2xl'}`}>
                    {title}
                    {status && (
                        <span className="ml-3 align-middle font-sans tracking-normal text-xs text-white bg-spider-cyan/70 rounded px-2 py-1">
                            {status}
                        </span>
                    )}
                </h4>
                <p className={`text-gray-300 mb-5 leading-relaxed ${wide ? '' : 'text-sm'}`}>{description}</p>
                <ul className={`flex flex-wrap gap-2 ${link ? 'mb-6' : ''}`}>
                    {tags.map((tag) => (
                        <li key={tag} className="px-2 py-1 bg-white/10 text-xs text-gray-200 rounded">
                            {tag}
                        </li>
                    ))}
                </ul>
                {link && (
                    <div className={`flex flex-wrap gap-3 ${wide ? '' : 'mt-auto'}`}>
                        <ProjectLink href={link} title={title} />
                        {code && <ProjectLink href={code} title={title} secondary />}
                    </div>
                )}
            </div>
        </motion.article>
    );
};

export default ProjectCard;
