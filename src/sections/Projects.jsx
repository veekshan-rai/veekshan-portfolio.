import { motion } from 'framer-motion';
import { FaGithub, FaFolderOpen } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects, social } from '../data/portfolio';

// Project images
import cashNestImg from '../img/CashNest.jpg';
import quickBiteImg from '../img/quickbite.jpg';
import trendFeetImg from '../img/trendfeet.jpg';
import recipeBookImg from '../img/recipebook.jpg';
import matImg from '../img/MAT.jpg';

const projectImages = {
  'Military Asset Tracker (MAT)': matImg,
  CashNest: cashNestImg,
  QuickBite: quickBiteImg,
  'Trend Feet': trendFeetImg,
  'Recipe Book': recipeBookImg,
};

export default function Projects() {
  return (
    <section id="projects" className="w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-neutral-800 font-medium text-sm sm:text-base">
          <FaFolderOpen className="text-neutral-500" size={16} />
          <span>Projects</span>
        </div>
      </div>

      {/* Vertical List Grid */}
      <div className="flex flex-col">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 py-6 sm:py-8 border-b border-neutral-200 last:border-0"
          >
            {/* Left: Project Image Squircle */}
            <div className={`w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-gradient-to-br ${project.gradient} p-0.5 shadow-md overflow-hidden`}>
              <div className="w-full h-full rounded-[14px] overflow-hidden">
                {projectImages[project.title] ? (
                  <img
                    src={projectImages[project.title]}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-neutral-100 rounded-[14px] flex items-center justify-center text-3xl sm:text-4xl">
                    {project.emoji}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Content container */}
            <div className="flex-1 min-w-0 w-full pt-1">
              {/* Header Row: Dot + Title & Year */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  <h3 className="text-lg font-bold text-neutral-900 tracking-tight lowercase">
                    {project.title}
                  </h3>
                </div>
                <span className="text-xs text-neutral-500 font-mono">
                  {project.year || '2024'}
                </span>
              </div>

              {/* Description */}
              <p className="text-[13px] sm:text-sm text-neutral-600 leading-relaxed mb-5 lowercase">
                {project.description}
              </p>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-[11px] font-mono rounded bg-blue-50 text-blue-700 border border-blue-200 lowercase"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links Row */}
              <div className="flex items-center gap-5 text-[13px] font-mono text-blue-600">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-blue-800 transition-colors"
                  >
                    github <FiArrowUpRight size={14} />
                  </a>
                )}
                {project.liveUrl !== '#' && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-blue-800 transition-colors"
                  >
                    site <FiArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
