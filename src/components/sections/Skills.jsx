import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Atom,
  Server,
  Braces,
  Terminal,
  Smartphone,
  Database,
  Table,
  FileCode,
  Palette,
  GitBranch,
  Sparkles,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

// 10 Explicitly Requested Skills with dedicated theme palettes & descriptions
const technicalSkills = [
  {
    id: 'react',
    name: 'React',
    domain: 'Frontend Framework',
    category: 'Frontend',
    icon: Atom,
    color: '#38bdf8',
    glowClass: 'group-hover:border-sky-400/50 group-hover:shadow-[0_0_25px_rgba(56,189,248,0.25)]',
    bgGradient: 'from-sky-500/15 via-slate-900 to-slate-950',
    description: 'Component-driven reactive user interfaces, custom hooks, and modern state architectures.',
    tags: ['Hooks', 'SPA', 'Virtual DOM'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    domain: 'Backend Runtime',
    category: 'Backend',
    icon: Server,
    color: '#22c55e',
    glowClass: 'group-hover:border-emerald-400/50 group-hover:shadow-[0_0_25px_rgba(34,197,94,0.25)]',
    bgGradient: 'from-emerald-500/15 via-slate-900 to-slate-950',
    description: 'Event-driven JavaScript runtime for RESTful APIs, asynchronous services, and server logic.',
    tags: ['REST APIs', 'Express', 'Async I/O'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    domain: 'Core Web Language',
    category: 'Frontend',
    icon: Braces,
    color: '#facc15',
    glowClass: 'group-hover:border-yellow-400/50 group-hover:shadow-[0_0_25px_rgba(250,204,21,0.25)]',
    bgGradient: 'from-yellow-500/15 via-slate-900 to-slate-950',
    description: 'Modern ES6+ syntax, asynchronous programming, promises, DOM manipulation, and modular code.',
    tags: ['ES6+', 'Async/Await', 'Events'],
  },
  {
    id: 'python',
    name: 'Python',
    domain: 'Programming & Logic',
    category: 'Backend',
    icon: Terminal,
    color: '#60a5fa',
    glowClass: 'group-hover:border-blue-400/50 group-hover:shadow-[0_0_25px_rgba(96,165,250,0.25)]',
    bgGradient: 'from-blue-500/15 via-slate-900 to-slate-950',
    description: 'Object-oriented programming, data structures, scripting, algorithm design, and backend frameworks.',
    tags: ['OOP', 'Scripting', 'Algorithms'],
  },
  {
    id: 'flutter',
    name: 'Flutter',
    domain: 'Cross-Platform Mobile',
    category: 'Mobile',
    icon: Smartphone,
    color: '#06b6d4',
    glowClass: 'group-hover:border-cyan-400/50 group-hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]',
    bgGradient: 'from-cyan-500/15 via-slate-900 to-slate-950',
    description: 'Cross-platform mobile application development for Android and iOS using Dart and declarative UI.',
    tags: ['Dart', 'Cross-Platform', 'Mobile UI'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    domain: 'NoSQL Database',
    category: 'Databases',
    icon: Database,
    color: '#4ade80',
    glowClass: 'group-hover:border-green-400/50 group-hover:shadow-[0_0_25px_rgba(74,222,128,0.25)]',
    bgGradient: 'from-green-500/15 via-slate-900 to-slate-950',
    description: 'Document-oriented database management, schema validation, aggregation pipelines, and indexing.',
    tags: ['Document Store', 'CRUD', 'Aggregation'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    domain: 'Relational Database',
    category: 'Databases',
    icon: Table,
    color: '#38bdf8',
    glowClass: 'group-hover:border-sky-400/50 group-hover:shadow-[0_0_25px_rgba(56,189,248,0.25)]',
    bgGradient: 'from-sky-500/15 via-slate-900 to-slate-950',
    description: 'Relational data modeling, SQL queries, table normalisation, joins, and ACID transactional integrity.',
    tags: ['SQL', 'Relational', 'Indexes'],
  },
  {
    id: 'html',
    name: 'HTML',
    domain: 'Markup & Structure',
    category: 'Frontend',
    icon: FileCode,
    color: '#fb923c',
    glowClass: 'group-hover:border-orange-400/50 group-hover:shadow-[0_0_25px_rgba(251,146,60,0.25)]',
    bgGradient: 'from-orange-500/15 via-slate-900 to-slate-950',
    description: 'Semantic document structure, web standards, accessibility principles, and clean document outlines.',
    tags: ['Semantic', 'Accessibility', 'Standards'],
  },
  {
    id: 'css',
    name: 'CSS',
    domain: 'Styling & Responsive Layouts',
    category: 'Frontend',
    icon: Palette,
    color: '#818cf8',
    glowClass: 'group-hover:border-indigo-400/50 group-hover:shadow-[0_0_25px_rgba(129,140,248,0.25)]',
    bgGradient: 'from-indigo-500/15 via-slate-900 to-slate-950',
    description: 'Modern styling systems, Flexbox, CSS Grid, media queries, keyframe animations, and Tailwind CSS.',
    tags: ['Flexbox/Grid', 'Responsive', 'Animations'],
  },
  {
    id: 'git',
    name: 'Git and GitHub',
    domain: 'Version Control & Team Collab',
    category: 'Tools',
    icon: GitBranch,
    color: '#c084fc',
    glowClass: 'group-hover:border-purple-400/50 group-hover:shadow-[0_0_25px_rgba(192,132,252,0.25)]',
    bgGradient: 'from-purple-500/15 via-slate-900 to-slate-950',
    description: 'Distributed version control, branch management, merge conflict resolution, and collaborative workflows.',
    tags: ['Branching', 'Pull Requests', 'CI Workflows'],
  },
];

const categories = ['All', 'Frontend', 'Backend', 'Databases', 'Mobile', 'Tools'];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const filteredSkills = activeCategory === 'All'
    ? technicalSkills
    : technicalSkills.filter((s) => s.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="skills" className="py-20 md:py-32 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Technical Skills"
          subtitle="Core technologies applied across frontend, backend, databases, mobile, and version control"
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-blue-400'
                  : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Animated Skill Cards Grid */}
        <motion.div
          ref={sectionRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
        >
          {filteredSkills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.id}
                layout
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group h-full"
              >
                <div
                  className={`h-full rounded-2xl p-5 bg-gradient-to-b ${skill.bgGradient} border border-slate-800/80 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between ${skill.glowClass}`}
                >
                  <div>
                    {/* Header: Icon & Category */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 transition-transform group-hover:scale-110"
                        style={{ color: skill.color }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-slate-900/90 text-slate-400 border border-slate-800">
                        {skill.category}
                      </span>
                    </div>

                    {/* Skill Title & Domain */}
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mb-3">
                      {skill.domain}
                    </p>

                    {/* Factual Description */}
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  {/* Sub-tags */}
                  <div className="mt-5 pt-3 border-t border-slate-800/70 flex flex-wrap gap-1.5">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-950/80 text-slate-400 border border-slate-800/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Factual Integrity Note */}
        <div className="mt-12 text-center">
          <p className="text-xs font-mono text-slate-500 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/40 border border-slate-800/60">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Honest Engineering: Skills reflect academic foundation & project practice without simulated percentage metrics.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
