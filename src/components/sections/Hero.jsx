import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Sparkles, Code2, CheckCircle2, Eye } from 'lucide-react'
import AnimatedText from '../ui/AnimatedText'
import Button from '../ui/Button'
import HeroCanvas from '../three/HeroCanvas'
import ProfilePhoto from '../ui/ProfilePhoto'
import CVModal from '../ui/CVModal'
import { GithubIcon, LinkedinIcon } from '../ui/Icons'
import { useMousePosition } from '../../hooks/useMousePosition'
import { personalInfo, cvConfig } from '../../constants'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Hero() {
  const mousePosition = useMousePosition()
  const [cvAlert, setCvAlert] = useState(false)
  const [isCvModalOpen, setIsCvModalOpen] = useState(false)

  const handleDownloadCv = async (e) => {
    e?.preventDefault?.()
    try {
      const res = await fetch(cvConfig.path, { method: 'HEAD' })
      const contentType = res.headers.get('content-type')
      if (res.ok && res.status === 200 && (!contentType || !contentType.includes('text/html'))) {
        const link = document.createElement('a')
        link.href = cvConfig.path
        link.download = cvConfig.displayName
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      } else {
        setCvAlert(true)
        setIsCvModalOpen(true)
        setTimeout(() => setCvAlert(false), 5000)
      }
    } catch {
      setCvAlert(true)
      setIsCvModalOpen(true)
      setTimeout(() => setCvAlert(false), 5000)
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 lg:py-28"
    >
      {/* Background cyber grid & glow effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-blue-600/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-purple-600/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#38bdf808_1px,transparent_1px)] [background-size:24px_24px] opacity-70"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ────── LEFT COLUMN: Bio & Call to Actions (7 cols) ────── */}
          <motion.div
            className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                {personalInfo.university}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                {personalInfo.academicLevel} Student
              </span>
            </motion.div>

            {/* Main Name */}
            <motion.div variants={itemVariants} className="mt-5">
              <h1 className="text-[2.1rem] sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.15]">
                <AnimatedText
                  text={personalInfo.name}
                  as="span"
                  className="inline-block"
                />
              </h1>
            </motion.div>

            {/* Sub-headline */}
            <motion.div variants={itemVariants} className="mt-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                {personalInfo.title}
              </h2>
            </motion.div>

            {/* Elevator Pitch */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300"
            >
              Software Engineering student at <span className="text-white font-medium">COMSATS University Islamabad (Vehari Campus)</span>, specializing in modern web architectures and mobile development with React, Node.js, Python, and Flutter.
            </motion.p>

            {/* Quick Tech Highlights */}
            <motion.div variants={itemVariants} className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start">
              {['React', 'Node.js', 'Python', 'Flutter', 'MongoDB', 'MySQL', 'Git'].map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900/80 text-slate-400 border border-slate-800"
                >
                  <Code2 className="h-3 w-3 text-blue-400" />
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start relative"
            >
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                className="group shadow-[0_0_25px_rgba(59,130,246,0.35)]"
              >
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <div className="relative flex flex-wrap gap-2">
                <Button
                  onClick={handleDownloadCv}
                  variant="outline"
                  size="lg"
                  className="hover:border-purple-400 hover:text-purple-300"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </Button>

                <button
                  type="button"
                  onClick={() => setIsCvModalOpen(true)}
                  aria-label="Preview CV online"
                  title="Preview CV"
                  className="px-3.5 py-3 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
                >
                  <Eye className="w-5 h-5" />
                </button>

                {cvAlert && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute bottom-full left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 mb-3 w-72 p-3 rounded-xl bg-slate-900 border border-purple-500/40 text-[11px] text-purple-300 font-mono shadow-2xl z-30 text-center sm:text-left"
                  >
                    📄 CV document not found: Place <code className="text-white font-bold">{cvConfig.fileName}</code> into <code className="text-white">public/files/</code> or click the Eye button to view details!
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Social Channels */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex items-center gap-4 justify-center lg:justify-start"
            >
              <span className="text-xs uppercase font-mono tracking-wider text-slate-500">Connect //</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit M. Saeed Uz Zaman's GitHub Profile"
                title="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 transition-all hover:border-blue-500/50 hover:text-blue-400 hover:scale-105 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit M. Saeed Uz Zaman's LinkedIn Profile"
                title="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 transition-all hover:border-purple-500/50 hover:text-purple-400 hover:scale-105 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)]"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email M. Saeed Uz Zaman"
                title="Send Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 transition-all hover:border-cyan-500/50 hover:text-cyan-400 hover:scale-105 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
              >
                <span className="font-mono text-sm">@</span>
              </a>
            </motion.div>
          </motion.div>

          {/* ────── RIGHT COLUMN: 3D Futuristic Artifact & Profile Photo (5 cols) ────── */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-center justify-center w-full"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            {/* Cyber Container Frame */}
            <div className="relative w-full max-w-md rounded-3xl p-1 bg-gradient-to-b from-blue-500/30 via-purple-500/20 to-transparent backdrop-blur-2xl shadow-[0_0_50px_rgba(59,130,246,0.15)] border border-slate-800/80">
              
              <div className="relative rounded-[22px] bg-slate-950/80 p-5 overflow-hidden">
                {/* HUD Header */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                    <span className="text-slate-300 font-semibold">SAEED // CORE_NODE</span>
                  </div>
                  <span className="text-[10px] text-slate-500">3D_INTERACTIVE</span>
                </div>

                {/* Profile Photo Card */}
                <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/80 mb-3">
                  <ProfilePhoto size="sm" showUploadHint={false} />

                  {/* Profile Details in Badge */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-bold text-white truncate">{personalInfo.name}</h3>
                      <CheckCircle2 className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                    </div>
                    <p className="text-xs text-blue-400 font-medium truncate">{personalInfo.title}</p>
                    <div className="mt-1 flex flex-col gap-0.5 text-[10px] text-slate-400 font-mono">
                      <span className="text-slate-300 truncate">{personalInfo.university}</span>
                      <span className="text-emerald-400">● {personalInfo.academicLevel} Standing</span>
                    </div>
                  </div>
                </div>

                {/* 3D Interactive Canvas Area */}
                <div className="relative h-64 sm:h-72 w-full rounded-2xl bg-gradient-to-b from-slate-900/40 to-slate-950/90 border border-slate-800/60 overflow-hidden">
                  <HeroCanvas mousePosition={mousePosition} />
                  
                  {/* Subtle 3D Interaction Guide Pill */}
                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 pointer-events-none px-3.5 py-1 rounded-full bg-slate-950/85 border border-slate-800 backdrop-blur-md text-[10px] font-mono text-slate-400 shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-ping" />
                    <span>Drag or hover to rotate 3D core</span>
                  </div>
                </div>

                {/* Bottom HUD metrics */}
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-900">
                  <div>
                    <span className="text-slate-400 font-semibold block">COMSATS</span>
                    Vehari Campus
                  </div>
                  <div>
                    <span className="text-blue-400 font-semibold block">DEGREE</span>
                    BS SE
                  </div>
                  <div>
                    <span className="text-purple-400 font-semibold block">SEMESTER</span>
                    8th
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* CV Preview Modal */}
      <CVModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />
    </section>
  )
}
