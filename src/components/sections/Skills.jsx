import PropTypes from 'prop-types'
import { motion, useReducedMotion } from 'framer-motion'
import django from '../../assets/icons/django.webp'
import html from '../../assets/icons/html.webp'
import css from '../../assets/icons/css.webp'
import react from '../../assets/icons/react.webp'
import javascript from '../../assets/icons/javascript.webp'
import mysql from '../../assets/icons/mysql.webp'
import python from '../../assets/icons/python.webp'
import git from '../../assets/icons/git.webp'
import { SKILLS, SKILLS_SECTION } from '../../config/skilldata.js'

// Skill icons — skilldata.js me sirf data hai, icons yahan hain
const SKILL_ICONS = {
    HTML: html,
    CSS: css,
    JavaScript: javascript,
    React: react,
    Git: git,
    MySQL: mysql,
    Python: python,
    Django: django,
}

// Merge skilldata.js SKILLS with local icons
const Skills = ({ darkMode }) => {
    const reduceMotion = useReducedMotion()
    const skills = SKILLS.map(skill => ({
        ...skill,
        icon: SKILL_ICONS[skill.name],
    }))

    return (
        <section
            id="skills"
            className='relative py-10 sm:py-16 lg:py-20 overflow-hidden'>
            <div className='relative overflow-hidden w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='text-center mb-10' data-aos='fade-up'>
                        <h2
                            className='sm:text-4xl text-3xl font-bold title-font
                            mb-4'
                            style={{
                                color: darkMode ? 'white' : '#1f2937'
                            }}
                        >{SKILLS_SECTION.heading} <span
                            style={{
                                background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                                color: 'transparent'
                            }}
                        >
                            {SKILLS_SECTION.headingHighlight}
                        </span></h2>
                        <p
                            className='text-lg max-w-2xl mx-auto leading-relaxed'
                            style={{
                                color: darkMode ? '#d1d5db' : '#4b5563'
                            }}>
                            {SKILLS_SECTION.subtitle}
                        </p>
                    </div>
                    <div
                        className='flex flex-wrap -m-2 sm:-m-4'
                        data-aos='fade-up'
                        data-aos-delay='100'>
                        {skills.map((skill, index) => (
                            <div
                                key={index}
                                className='p-2 sm:p-4 lg:w-1/4 md:w-1/2 w-1/2'
                                data-aos='fade-up'
                                data-aos-delay={`${Math.min(100, 50 + index * 25)}`}>
                                <div
                                    style={{
                                        background: darkMode
                                            ? 'linear-gradient(to bottom right, #1f2937, #111827)'
                                            : 'linear-gradient(to bottom right, #ffffff, #f3f4f6)',
                                        borderColor: darkMode ? '#374151' : '#e5e7eb'
                                    }}
                                    className='h-full p-4 sm:p-6 rounded-2xl border
                                    hover:border-blue-500/50 transition-all
                                    duration-300 hover:-translate-y-3 group
                                    hover:shadow-[0_8px_40px_rgb(59,130,246,0.2)]
                                    hover:scale-[1.02]'>
                                    <div className='flex flex-col sm:flex-row items-center mb-4 sm:mb-6 text-center sm:text-left'>
                                        <div className='relative'>
                                            {/* Icon glow */}
                                            <div className='absolute inset-0 bg-blue-500/20 rounded-full
                                                blur-xl opacity-0 group-hover:opacity-100
                                                transition-opacity duration-500' />
                                            <img
                                                src={skill.icon}
                                                alt={skill.name}
                                                width={64}
                                                height={64}
                                                loading='lazy'
                                                decoding='async'
                                                className='relative w-12 h-12 sm:w-16 sm:h-16 object-contain
                                                group-hover:scale-125 group-hover:rotate-6
                                                transition-all duration-300 ease-out' />
                                        </div>
                                        <h3
                                            className='text-lg sm:text-2xl font-bold mt-2 sm:mt-0 sm:ml-4
                                            group-hover:text-blue-400 transition-colors
                                            duration-300'
                                            style={{
                                                color: darkMode ? 'white' : '#1f2937'
                                            }}>
                                            {skill.name}
                                        </h3>
                                    </div>
                                    <div className='mb-2 flex justify-between
                                    items-center'>
                                        <span
                                            className='font-medium text-xs sm:text-sm'
                                            style={{
                                                color: darkMode ? '#d1d5db' : '#6b7280'
                                            }}>
                                            {SKILLS_SECTION.proficiencyLabel}
                                        </span>
                                        <span
                                            style={{
                                                background: 'linear-gradient(to right, #3b82f6, #06b6d4)',
                                                WebkitBackgroundClip: 'text',
                                                backgroundClip: 'text',
                                                color: 'transparent'
                                            }}
                                            className='font-bold text-xs sm:text-sm'>
                                            {skill.level}%
                                        </span>
                                    </div>
                                    <motion.div
                                        className='w-full rounded-full h-2.5 sm:h-3 overflow-hidden'
                                        style={{
                                            backgroundColor: darkMode ? '#374151' : '#e5e7eb'
                                        }}
                                        initial='hidden'
                                        whileInView='visible'
                                        viewport={{ once: true, amount: 0.4 }}>
                                        <motion.div
                                            variants={{
                                                hidden: { width: 0 },
                                                visible: { width: `${skill.level}%` },
                                            }}
                                            transition={{ duration: reduceMotion ? 0 : 1, ease: 'easeOut' }}
                                            className={`h-full rounded-full bg-linear-to-r
                                            ${skill.color} transition-shadow duration-300
                                            ease-out group-hover:shadow-[0_0_12px_rgba(59,130,246,0.4)]`}>
                                        </motion.div>
                                    </motion.div>
                                    <div className={`mt-4 sm:mt-6 pt-3 sm:pt-4 border-t
                                    transition-colors duration-300
                                    ${darkMode ? 'border-gray-700 group-hover:border-blue-500/30' : 'border-gray-200 group-hover:border-blue-400/50'}`}>
                                        <div
                                            className='h-1 rounded-full opacity-60
                                            group-hover:opacity-100 group-hover:w-full
                                            transition-all duration-400 w-1/3'
                                            style={{
                                                background: 'linear-gradient(to right, #3b82f6, #06b6d4)'
                                            }}>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

            </div>
        </section>
    );
};

Skills.propTypes = {
  /** Whether dark mode is active */
  darkMode: PropTypes.bool.isRequired,
}

export default Skills

