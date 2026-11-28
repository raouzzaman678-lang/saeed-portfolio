import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Download, GraduationCap, Building2, BookOpen, Sparkles, Terminal, CheckCircle2, FileText } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import ProfilePhoto from '../ui/ProfilePhoto';
import Button from '../ui/Button';
import { personalInfo } from '../../constants';

const MilestoneStat = ({ value, label, subtext }) => {
  return (
    <GlassCard className="text-center border-slate-800/90 hover:border-blue-500/40 p-5">
      <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
        {value}
      </p>
      <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-200 tracking-wide">{label}</p>
      {subtext && <p className="text-[11px] text-slate-500 font-mono mt-0.5">{subtext}</p>}
    </GlassCard>
  );
};

const About = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [cvAlert, setCvAlert] = useState(false);

  const handleDownloadCv = (e) => {
    if (personalInfo.resumeUrl === '#' || !personalInfo.resumeUrl) {
      e.preventDefault();
      setCvAlert(true);
      setTimeout(() => setCvAlert(false), 4500);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="about" className="py-20 md:py-32 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="Software Engineering student and aspiring Full Stack Developer committed to building scalable digital solutions"
        />

        <motion.div
          ref={sectionRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
        >
          {/* Left Column: Premium Profile Photo Card & Real Academic Info (5 cols) */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm rounded-3xl p-1 bg-gradient-to-b from-blue-500/20 via-purple-500/10 to-transparent border border-slate-800/80 backdrop-blur-xl shadow-2xl">
              <div className="rounded-[22px] bg-slate-950/85 p-6 flex flex-col items-center text-center">
                
                {/* 3D Tilt Profile Photo Frame */}
                <ProfilePhoto size="lg" className="mb-5" />

                <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-1.5 justify-center">
                  <span>{personalInfo.name}</span>
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                </h3>
                
                <p className="text-sm font-semibold text-gradient mt-1">
                  {personalInfo.title}
                </p>

                {/* Academic Institution Card */}
                <div className="w-full mt-5 p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 text-left space-y-2">
                  <div className="flex items-start gap-2.5">
                    <GraduationCap className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="text-slate-400 block font-mono text-[10px]">PROGRAM</span>
                      <span className="text-white font-medium">{personalInfo.degree}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Building2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="text-slate-400 block font-mono text-[10px]">INSTITUTION</span>
                      <span className="text-slate-200">{personalInfo.university}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <BookOpen className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="text-slate-400 block font-mono text-[10px]">STATUS</span>
                      <span className="text-emerald-400 font-semibold">{personalInfo.academicLevel}</span>
                    </div>
                  </div>
                </div>

                {/* Download CV Action */}
                <div className="w-full mt-5 relative">
                  <Button
                    onClick={handleDownloadCv}
                    href={personalInfo.resumeUrl !== '#' ? personalInfo.resumeUrl : undefined}
                    download={personalInfo.resumeUrl !== '#' ? 'M_Saeed_Uz_Zaman_CV.pdf' : undefined}
                    variant="primary"
                    size="md"
                    className="w-full justify-center shadow-lg shadow-blue-500/20"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download CV
                  </Button>

                  {/* Graceful placeholder alert */}
                  {cvAlert && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute -top-16 left-0 right-0 p-2.5 rounded-xl bg-slate-900 border border-blue-500/50 text-[11px] text-blue-300 font-mono shadow-xl text-center z-20"
                    >
                      📄 CV file placeholder: Place your <code>cv.pdf</code> in the <code>public/</code> folder to enable direct download!
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Professional Developer Narrative & Core Competencies (7 cols) */}
          <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SOFTWARE ENGINEER IN TRAINING</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
              Bridging robust software engineering logic with seamless full-stack applications.
            </h3>

            <div className="space-y-4 text-slate-300 text-base leading-relaxed">
              <p>
                Hello! I am <strong className="text-white font-semibold">M. Saeed Uz Zaman</strong>, a passionate 
                Software Engineering student currently enrolled in the <strong className="text-blue-400 font-semibold">8th Semester</strong> at 
                <strong className="text-white"> COMSATS University Islamabad, Vehari Campus</strong>.
              </p>

              <p>
                My educational background has provided me with a rigorous grounding in software architecture, 
                data structures, database management systems, and algorithms. In parallel, I actively build full-stack web 
                applications and cross-platform mobile experiences using <strong className="text-white">React, Node.js, Python, MongoDB, MySQL, and Flutter</strong>.
              </p>

              <p>
                I thrive on solving complex technical problems, writing modular and reusable code, and designing 
                interfaces that are not only performant but also visually captivating. I continuously refine my workflows 
                with <strong className="text-white">Git and GitHub</strong>, adhering to industry-standard version control and clean code conventions.
              </p>
            </div>

            {/* Quick Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center gap-2 text-blue-400 font-semibold text-sm mb-1.5">
                  <Terminal className="w-4 h-4" />
                  Full Stack Development
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  End-to-end architectures utilizing modern React frontends, Node.js / Python servers, and SQL/NoSQL storage.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center gap-2 text-purple-400 font-semibold text-sm mb-1.5">
                  <FileText className="w-4 h-4" />
                  Software Quality & Design
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Emphasis on modularity, clean documentation, Git collaboration, and responsive UI design across all form factors.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Real Academic & Tech Highlights (Only verified data) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16"
        >
          <motion.div variants={itemVariants}>
            <MilestoneStat
              value="8th"
              label="Academic Semester (Final Year)"
              subtext="COMSATS University Islamabad"
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <MilestoneStat
              value="10"
              label="Core Technologies"
              subtext="Web, Backend, Database & Mobile"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <MilestoneStat
              value="BS SE"
              label="Software Engineering"
              subtext="Accredited Degree Program"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
