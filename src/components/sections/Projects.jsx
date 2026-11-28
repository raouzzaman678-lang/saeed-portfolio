import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ExternalLink,
  CheckCircle2,
  Clock,
  Info,
  HardDrive,
  Pill,
  Activity,
  Bot,
  Users,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';
import { projects } from '../../constants';
import SectionHeading from '../ui/SectionHeading';
import ProjectModal from '../ui/ProjectModal';
import { GithubIcon } from '../ui/Icons';

// Custom Tech Visual Thumbnails for each project
const projectThumbnails = {
  'iron-store-pos': (
    <div className="relative w-full h-48 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950/40 p-4 flex flex-col justify-between overflow-hidden border-b border-slate-800/80">
      <div className="flex items-center justify-between text-xs font-mono text-blue-400">
        <span className="flex items-center gap-1.5 font-semibold">
          <HardDrive className="w-3.5 h-3.5" />
          IRON_POS // DESKTOP
        </span>
        <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px]">
          OFFLINE DB
        </span>
      </div>

      {/* POS Terminal Visual Representation */}
      <div className="space-y-2 py-1">
        <div className="p-2.5 rounded-xl bg-slate-950/90 border border-blue-500/20 space-y-1.5 font-mono text-[10px]">
          <div className="flex justify-between text-slate-400">
            <span>Rebar & Iron Sheets (Kg)</span>
            <span className="text-emerald-400">Paid [Cash]</span>
          </div>
          <div className="flex justify-between text-slate-300 font-bold border-t border-slate-800 pt-1">
            <span>Customer Ledger Balance</span>
            <span className="text-blue-400">Auto-Audited</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
        <span>SQLite / MySQL Engine</span>
        <span className="text-blue-400">Thermal Receipt Ready</span>
      </div>
    </div>
  ),
  'pharmacy-pos': (
    <div className="relative w-full h-48 bg-gradient-to-br from-purple-950/40 via-slate-900 to-slate-950 p-4 flex flex-col justify-between overflow-hidden border-b border-slate-800/80">
      <div className="flex items-center justify-between text-xs font-mono text-purple-400">
        <span className="flex items-center gap-1.5 font-semibold">
          <Pill className="w-3.5 h-3.5" />
          PHARMA_CORE // POS
        </span>
        <span className="px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-[10px]">
          BATCH TRACKER
        </span>
      </div>

      {/* Batch & Expiry Visual */}
      <div className="grid grid-cols-2 gap-2 py-1 font-mono text-[10px]">
        <div className="p-2 rounded-xl bg-slate-950/90 border border-purple-500/20">
          <span className="text-slate-500 block text-[9px]">EXPIRY AUDIT</span>
          <span className="text-emerald-400 font-bold">Zero Expired</span>
        </div>
        <div className="p-2 rounded-xl bg-slate-950/90 border border-purple-500/20">
          <span className="text-slate-500 block text-[9px]">STOCK ENGINE</span>
          <span className="text-purple-300 font-bold">Batch Verified</span>
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
        <span>Formula Alternative Search</span>
        <span className="text-purple-400">SQL Schema</span>
      </div>
    </div>
  ),
  'smart-traffic-simulation': (
    <div className="relative w-full h-48 bg-gradient-to-br from-cyan-950/40 via-slate-900 to-slate-950 p-4 flex flex-col justify-between overflow-hidden border-b border-slate-800/80">
      <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
        <span className="flex items-center gap-1.5 font-semibold">
          <Activity className="w-3.5 h-3.5" />
          SIM_TRAFFIC // ALGO
        </span>
        <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[10px]">
          PYTHON
        </span>
      </div>

      {/* Intersection Queue Simulation Graphic */}
      <div className="flex items-center justify-around py-1">
        <div className="flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="text-[9px] font-mono text-slate-400 mt-1">North: Flow</span>
        </div>
        <div className="h-10 w-px bg-slate-800" />
        <div className="text-center font-mono text-[10px]">
          <span className="text-cyan-400 font-bold block">Adaptive Timing</span>
          <span className="text-slate-500 text-[9px]">Queue-Length Driven</span>
        </div>
        <div className="h-10 w-px bg-slate-800" />
        <div className="flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
          <span className="text-[9px] font-mono text-slate-400 mt-1">East: Wait</span>
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
        <span>Discrete Simulation</span>
        <span className="text-cyan-400">Bottleneck Minimizer</span>
      </div>
    </div>
  ),
  'ai-fake-news-detection': (
    <div className="relative w-full h-48 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-950 p-4 flex flex-col justify-between overflow-hidden border-b border-slate-800/80">
      <div className="flex items-center justify-between text-xs font-mono text-indigo-400">
        <span className="flex items-center gap-1.5 font-semibold">
          <Bot className="w-3.5 h-3.5" />
          NLP_FACTCHECK // ML
        </span>
        <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[10px] text-amber-400">
          IN PROGRESS
        </span>
      </div>

      {/* Classification Pipeline UI */}
      <div className="p-2.5 rounded-xl bg-slate-950/90 border border-indigo-500/20 font-mono text-[10px] space-y-1">
        <div className="flex justify-between text-slate-400">
          <span>TF-IDF Vectorizer</span>
          <span className="text-indigo-400">Text Extracted</span>
        </div>
        <div className="flex justify-between text-slate-300 font-bold">
          <span>Credibility Probability</span>
          <span className="text-emerald-400">Evaluating...</span>
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
        <span>Supervised Classification</span>
        <span className="text-indigo-400">Python + Scikit-Learn</span>
      </div>
    </div>
  ),
  'bank-queue-simulation': (
    <div className="relative w-full h-48 bg-gradient-to-br from-blue-950/40 via-slate-900 to-indigo-950/40 p-4 flex flex-col justify-between overflow-hidden border-b border-slate-800/80">
      <div className="flex items-center justify-between text-xs font-mono text-blue-400">
        <span className="flex items-center gap-1.5 font-semibold">
          <Users className="w-3.5 h-3.5" />
          M/M/c QUEUE // SIM
        </span>
        <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px]">
          STATISTICS
        </span>
      </div>

      {/* Teller Service Utilization Stats */}
      <div className="grid grid-cols-3 gap-2 py-1 font-mono text-[10px] text-center">
        <div className="p-1.5 rounded-lg bg-slate-950/90 border border-slate-800">
          <span className="text-slate-500 block text-[8px]">TELLERS</span>
          <span className="text-white font-bold">Multi (c)</span>
        </div>
        <div className="p-1.5 rounded-lg bg-slate-950/90 border border-slate-800">
          <span className="text-slate-500 block text-[8px]">WAIT TIME</span>
          <span className="text-blue-400 font-bold">Optimized</span>
        </div>
        <div className="p-1.5 rounded-lg bg-slate-950/90 border border-slate-800">
          <span className="text-slate-500 block text-[8px]">ARRIVAL</span>
          <span className="text-purple-400 font-bold">Poisson</span>
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
        <span>Queueing Theory Model</span>
        <span className="text-blue-400">Staffing Efficiency</span>
      </div>
    </div>
  ),
  'charity-management-app': (
    <div className="relative w-full h-48 bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 p-4 flex flex-col justify-between overflow-hidden border-b border-slate-800/80">
      <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
        <span className="flex items-center gap-1.5 font-semibold">
          <HeartHandshake className="w-3.5 h-3.5" />
          AID_CONNECT // APP
        </span>
        <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[10px] text-amber-400">
          IN PROGRESS
        </span>
      </div>

      {/* Cross-platform graphic */}
      <div className="p-2.5 rounded-xl bg-slate-950/90 border border-emerald-500/20 font-mono text-[10px] space-y-1">
        <div className="flex justify-between text-slate-400">
          <span>Mobile: Flutter</span>
          <span className="text-emerald-400">Donor App</span>
        </div>
        <div className="flex justify-between text-slate-400">
          <span>Web: React + Node</span>
          <span className="text-blue-400">Admin Console</span>
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
        <span>Transparent Aid Allocation</span>
        <span className="text-emerald-400">Mobile + Web</span>
      </div>
    </div>
  ),
};

const filterTabs = [
  'All',
  'Desktop & POS',
  'Simulation',
  'AI & ML',
  'Web & Mobile',
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const filteredProjects =
    activeTab === 'All'
      ? projects
      : projects.filter((p) => p.category === activeTab);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="projects" className="py-20 md:py-32 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Featured Projects"
          subtitle="Enterprise POS systems, computational simulations, machine learning models, and full-stack applications"
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-blue-400'
                  : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Responsive Projects Grid (1 col mobile, 2 col tablet, 3 col desktop) */}
        <motion.div
          ref={sectionRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {filteredProjects.map((project) => {
            const isCompleted = project.statusType === 'completed';

            return (
              <motion.div
                key={project.id}
                layout
                variants={cardVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group flex"
              >
                {/* 3D Tilt & Glassmorphism Card */}
                <div className="relative w-full rounded-3xl p-1 bg-gradient-to-b from-blue-500/20 via-purple-500/10 to-transparent border border-slate-800/80 group-hover:border-blue-500/50 group-hover:shadow-[0_0_35px_rgba(59,130,246,0.2)] transition-all duration-300 flex flex-col justify-between overflow-hidden bg-slate-950/80 backdrop-blur-xl">
                  
                  <div>
                    {/* Project Custom Visual Thumbnail */}
                    <div className="relative rounded-t-2xl overflow-hidden">
                      {projectThumbnails[project.id]}
                    </div>

                    {/* Card Content Body */}
                    <div className="p-6">
                      {/* Status & Category */}
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium ${
                            isCompleted
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                              : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                          }`}
                        >
                          {isCompleted ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Completed</span>
                            </>
                          ) : (
                            <>
                              <Clock className="w-3 h-3 animate-pulse" />
                              <span>Work in Progress</span>
                            </>
                          )}
                        </span>
                        
                        <span className="text-[10px] font-mono text-slate-500 uppercase">
                          {project.category}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-semibold text-gradient mt-0.5 mb-3">
                        {project.subtitle}
                      </p>

                      {/* Description */}
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5 line-clamp-3">
                        {project.description}
                      </p>

                      {/* Tech Stack Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900/60 text-slate-500">
                            +{project.tags.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="p-6 pt-0 border-t border-slate-900 mt-2 flex flex-col gap-2.5">
                    {/* View Details Interactive Trigger */}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-blue-500/50 transition-all duration-300"
                    >
                      <Info className="w-3.5 h-3.5 text-blue-400" />
                      <span>View Project Details</span>
                      <ArrowRight className="w-3 h-3 ml-auto text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </button>

                    {/* Secondary Link Buttons */}
                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium text-slate-300 bg-slate-950 border border-slate-800 hover:text-white hover:border-slate-700 transition-colors"
                        title="GitHub Repository"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>

                      {project.live && project.live !== '#' ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Demo</span>
                        </a>
                      ) : (
                        <span className="flex-1 flex items-center justify-center py-2 px-3 rounded-lg text-[10px] font-mono text-slate-500 bg-slate-950/40 border border-slate-900">
                          {isCompleted ? 'Offline System' : 'In Dev'}
                        </span>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Interactive Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
