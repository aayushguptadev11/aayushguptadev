import { useState, Suspense, lazy } from 'react'
import PropTypes from 'prop-types'
import { AnimatePresence, motion } from 'framer-motion'
import project1 from '../../assets/projects/project_1.webp'
import project2 from '../../assets/projects/project_2.webp'
import project3 from '../../assets/projects/project_3.webp'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { PROJECTS, PROJECTS_SECTION } from '../../config/projectdata.js'
import ImageWithSkeleton from '../ui/ImageWithSkeleton'

// Both modals are interaction-only UI — keep them out of the initial bundle
// (they mount on the first open and stay mounted so exit animations still play).
const ProjectModal = lazy(() => import('../modals/ProjectModal'))
const ComingSoonModal = lazy(() => import('../modals/ComingSoonModal'))

// Project images map — projectdata.js mein sirf id hai, images yahan hain
const PROJECT_IMAGES = {
    1: project1,
    2: project2,
    3: project3,
}

/**
 * Projects Section Component
 * Displays project cards with category filter and animated transitions.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode - Whether dark mode is active
 */
const Projects = ({ darkMode }) => {
    const [activeFilter, setActiveFilter] = useState('All')
    const [showAll, setShowAll] = useState(false)
    const [selectedProject, setSelectedProject] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [comingSoonOpen, setComingSoonOpen] = useState(false)
    const [comingSoonTitle, setComingSoonTitle] = useState('')
    // Flips on the first modal interaction, which is what pulls in the chunk
    const [dialogsRequested, setDialogsRequested] = useState(false)

    const openComingSoon = (title) => {
        setComingSoonTitle(title)
        setComingSoonOpen(true)
        setDialogsRequested(true)
    }

    const openModal = (project) => {
        setSelectedProject(project)
        setIsModalOpen(true)
        setDialogsRequested(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setSelectedProject(null)
    }

    const projects = PROJECTS

    const filters = ['All', ...new Set(projects.map(p => p.category))]
    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter(p => p.category === activeFilter)
    const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3)

    return (
        <section
            id='projects'
            className='relative py-10 sm:py-16 lg:py-20'>
            <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='text-center mb-10' data-aos='fade-up'>
                    <h2
                        className='text-3xl sm:text-4xl font-bold mb-3'
                        style={{
                            color: darkMode ? 'white' : '#1f2937'
                        }}>
                        {PROJECTS_SECTION.heading} <span
                            style={{
                                background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                                color: 'transparent'
                            }}>
                            {PROJECTS_SECTION.headingHighlight}
                        </span>
                    </h2>
                    <p
                        className='max-w-xl mx-auto'
                        style={{
                            color: darkMode ? '#d1d5db' : '#6b7280'
                        }}>
                        {PROJECTS_SECTION.subtitle}
                    </p>
                </div>

                {/* Filter Buttons */}
                <div
                    className='flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10'
                    data-aos='fade-up'
                    data-aos-delay='100'>
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type='button'
                            aria-pressed={activeFilter === filter}
                            onClick={() => { setActiveFilter(filter); setShowAll(false) }}
                            className={`min-h-11 px-4 sm:px-5 rounded-xl text-[13px] sm:text-sm font-semibold
                            transition-all duration-300 border cursor-pointer
                            ${activeFilter === filter
                                ? 'bg-linear-to-r from-blue-500 to-cyan-500 text-white border-transparent shadow-lg shadow-blue-500/25'
                                : darkMode
                                    ? 'bg-gray-800 text-gray-300 border-gray-700 hover:border-blue-500/50 hover:text-blue-400'
                                    : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:text-blue-500'
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Projects Grid — keyed by filter so a filter change unmounts the
                    previous cards immediately instead of leaving them mid-exit */}
                <div
                    key={activeFilter}
                    className='grid grid-cols-1 md:grid-cols-2
                lg:grid-cols-3 gap-5 mb-12'>
                    <AnimatePresence mode='popLayout'>
                    {visibleProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className={`group relative flex flex-col overflow-hidden rounded-2xl border
                            backdrop-blur-xl
                            ${darkMode
                                ? 'border-white/10 bg-linear-to-br from-gray-800/80 to-gray-900/90'
                                : 'border-gray-900/10 bg-linear-to-br from-white/90 to-gray-50/95'}`}>
                            {/* Image with overlay */}
                            <button
                                type='button'
                                onClick={() => openModal(project)}
                                aria-label={`View ${project.title} details`}
                                className='relative block h-44 w-full overflow-hidden text-left
                                sm:h-48 lg:h-52
                                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset
                                focus-visible:ring-blue-500'>
                                <ImageWithSkeleton
                                    src={PROJECT_IMAGES[project.id]}
                                    alt={`${project.title} preview`}
                                    darkMode={darkMode}
                                    width={800}
                                    height={500}
                                    className='h-full w-full object-cover
                                    transition-transform duration-500 ease-out group-hover:scale-110'
                                />
                                <span className='absolute left-3 top-3 z-10 inline-flex items-center gap-1.5
                                    rounded-full border border-white/15 bg-black/55 px-2.5 py-1
                                    text-[10px] font-semibold uppercase tracking-[0.14em] text-white
                                    shadow-sm backdrop-blur-md'>
                                    <span className='h-1.5 w-1.5 rounded-full bg-cyan-400' aria-hidden='true' />
                                    {project.category}
                                </span>

                                {/* View hint: always visible on touch screens, centered pill on hover on desktop */}
                                <div className='absolute inset-0 flex items-end sm:hidden
                                    bg-linear-to-t from-black/75 via-black/15 to-transparent pointer-events-none'>
                                    <span className='m-3 text-xs font-semibold tracking-wide text-white'>
                                        {PROJECTS_SECTION.viewProject}
                                    </span>
                                </div>
                                <div className='absolute inset-0 hidden items-center justify-center sm:flex
                                    bg-linear-to-t from-black/70 via-black/15 to-transparent
                                    opacity-0 transition-opacity duration-500 pointer-events-none
                                    group-hover:opacity-100 group-focus-within:opacity-100'>
                                    <span className='inline-flex translate-y-3 items-center gap-1.5 rounded-lg
                                        border border-white/30 bg-white/20 px-4 py-2 text-xs font-semibold
                                        text-white shadow-sm backdrop-blur-sm
                                        transition-transform duration-500
                                        group-hover:translate-y-0 group-focus-within:translate-y-0'>
                                        <ExternalLink className='h-3.5 w-3.5' />
                                        {PROJECTS_SECTION.viewProject}
                                    </span>
                                </div>

                                {/* Gradient accent bar */}
                                <span
                                    aria-hidden='true'
                                    className='absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-blue-500 to-cyan-500'
                                />
                            </button>

                            <div className='flex flex-1 flex-col p-4 sm:p-5'>
                                <h3
                                    className='mb-1 line-clamp-2 text-lg font-bold
                                    leading-snug tracking-tight sm:text-xl'
                                    style={{
                                        color: darkMode ? 'white' : '#1f2937'
                                    }}>
                                    {project.title}
                                </h3>

                                <p
                                    className='mb-3 line-clamp-2 min-h-[2lh] text-sm leading-relaxed'
                                    style={{
                                        color: darkMode ? '#9ca3af' : '#6b7280'
                                    }}>
                                    {project.desc}
                                </p>

                                <div className='mb-4 flex flex-wrap gap-1.5'>
                                    {project.tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className={`rounded-lg border px-2 py-1 text-[11px]
                                            font-medium tracking-wide
                                            ${darkMode
                                                ? 'border-white/10 bg-white/5 text-gray-300'
                                                : 'border-gray-900/10 bg-gray-900/5 text-gray-600'}`}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className='mt-auto flex gap-2.5'>
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            onClick={(e) => e.stopPropagation()}
                                            className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1.5
                                            rounded-xl border px-3 text-sm font-semibold
                                            transition-all duration-300 hover:-translate-y-0.5
                                            ${darkMode
                                                ? 'border-white/10 bg-white/5 text-gray-100 hover:border-blue-400/50 hover:bg-white/10'
                                                : 'border-gray-900/10 bg-gray-50 text-gray-700 hover:border-blue-400 hover:bg-blue-50'}`}>
                                            <FaGithub className='text-base' />
                                            <span>{PROJECTS_SECTION.codeLabel}</span>
                                        </a>
                                    )}

                                    {/* Demo  */}
                                    <a
                                        href={project.live}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            if (project.live === '#') {
                                                e.preventDefault()
                                                openComingSoon(project.title)
                                            }
                                        }}
                                        style={{
                                            background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                                        }}
                                        className='inline-flex min-h-11 flex-1 items-center justify-center gap-1.5
                                        rounded-xl px-3 text-sm font-semibold text-white
                                        shadow-lg shadow-blue-500/20 transition-all duration-300
                                        hover:-translate-y-0.5 hover:shadow-blue-500/40'>
                                        <FaExternalLinkAlt className='text-xs' />
                                        <span>{PROJECTS_SECTION.demoLabel}</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    </AnimatePresence>
                </div>

                {/* Project Preview Modal — AnimatePresence lives here so the exit animation plays */}
                <Suspense fallback={null}>
                    {dialogsRequested && (
                        <>
                            <AnimatePresence>
                                {isModalOpen && selectedProject && (
                                    <ProjectModal
                                        key='project-modal'
                                        isOpen={isModalOpen}
                                        onClose={closeModal}
                                        project={selectedProject}
                                        darkMode={darkMode}
                                        image={PROJECT_IMAGES[selectedProject.id]}
                                        onLiveDemo={() => openComingSoon(selectedProject.title)}
                                    />
                                )}
                            </AnimatePresence>

                            {/* Coming Soon Modal */}
                            <ComingSoonModal
                                isOpen={comingSoonOpen}
                                onClose={() => setComingSoonOpen(false)}
                                title={comingSoonTitle}
                                darkMode={darkMode}
                            />
                        </>
                    )}
                </Suspense>

                {/* Only meaningful while there is something left to reveal */}
                {filteredProjects.length > 3 && (
                    <div className='text-center mt-10'>
                        <motion.button
                            type='button'
                            onClick={() => setShowAll(!showAll)}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            aria-expanded={showAll}
                            style={{
                                background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                            }}
                            className='inline-flex items-center font-semibold
                            gap-2 px-7 py-4 text-white
                            text-sm rounded-xl hover:shadow-lg
                            hover:shadow-blue-500/25 transition-all cursor-pointer'
                            data-aos='zoom-in'
                            data-aos-delay='100'
                        >
                            <span>{showAll ? PROJECTS_SECTION.showLessLabel : PROJECTS_SECTION.viewAllLabel(filteredProjects.length - visibleProjects.length)}</span>
                            <ChevronDown
                                className={`w-4 h-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`}
                            />
                        </motion.button>
                    </div>
                )}
            </div>
        </section>
    )
}


Projects.propTypes = {
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
}

export default Projects