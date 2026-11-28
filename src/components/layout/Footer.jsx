import { ArrowUp, ArrowUpRight, Heart, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { navLinks, personalInfo } from '../../constants';

const currentYear = new Date().getFullYear();

const Footer = () => {

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = navLinks.map((link) =>
    link.id === 'cv' ? { ...link, label: 'Curriculum Vitae' } : link
  );

  return (
    <footer className="relative mt-20 border-t border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
      {/* Gradient top border with electric blue & purple */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-purple-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          {/* Brand & Bio Column (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              className="inline-block"
            >
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-500 bg-clip-text text-transparent">
                {personalInfo.name}
              </h3>
            </a>

            <p className="text-sm font-medium text-blue-400">
              {personalInfo.title}
            </p>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              {personalInfo.tagline}. Based in {personalInfo.location}. Open to software
              engineering, full-stack, and mobile app opportunities.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-blue-400 hover:border-blue-500/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300"
                aria-label="Visit M. Saeed Uz Zaman's GitHub Profile"
                title="GitHub Profile"
              >
                <GithubIcon size={18} />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-purple-400 hover:border-purple-500/40 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-300"
                aria-label="Visit M. Saeed Uz Zaman's LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <LinkedinIcon size={18} />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300"
                aria-label="Send an email to M. Saeed Uz Zaman"
                title="Direct Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Navigation Column (4 cols) */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              Quick Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className="group inline-flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition-colors duration-200"
                  >
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-blue-400 transition-all duration-200"
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Actions Column (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              Direct Inquiries
            </h4>

            <div className="space-y-2 text-sm text-slate-400">
              <p className="text-xs text-slate-500 font-mono">PRIMARY INBOX</p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-slate-300 hover:text-blue-400 font-medium transition-colors block truncate"
              >
                {personalInfo.email}
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll back to top of page"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/80 text-xs font-mono text-slate-300 hover:text-white hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300 cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
                Back to Top
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar / Dynamic Copyright */}
        <div className="border-t border-slate-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 font-mono text-center sm:text-left">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
            Designed & Engineered with{' '}
            <Heart size={13} className="text-rose-500 fill-rose-500 inline" /> for Web &
            Mobile
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
