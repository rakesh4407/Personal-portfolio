import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight, Download, Copy, Check } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './ui/SocialIcons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-16 sm:pt-20 pb-12">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/3 -right-32 w-80 h-80 bg-accent/10 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-6 sm:pt-8 lg:pt-10 pb-10 sm:pb-14 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text */}
          <motion.div variants={container} initial="hidden" animate="visible" className="lg:col-span-7 order-1">
            <motion.div variants={item} className="flex flex-wrap gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                <MapPin size={13} className="text-primary-light" /> {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                🎓 BCA AI & Data Science • CGPA 9.22/10
              </span>
            </motion.div>

            <motion.h1 variants={item} className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-bold font-heading leading-[1.12] mb-5 tracking-tight">
              <span className="text-white">Building Intelligent</span><br className="hidden sm:inline" />{' '}
              <span className="text-white">Systems Through</span><br className="hidden sm:inline" />{' '}
              <span className="gradient-text">AI, Data & Engineering.</span>
            </motion.h1>

            <motion.p variants={item} className="text-base sm:text-lg text-gray-300/90 leading-relaxed mb-5 max-w-xl">
              {personalInfo.intro}
            </motion.p>

            <motion.div variants={item} className="flex items-center gap-2 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-sm text-gray-400">Open to Internship & Project Opportunities</span>
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap gap-3 mb-6">
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-blue-600 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none text-white font-semibold transition-colors shadow-lg shadow-primary/20 text-sm"
              >
                Explore Projects
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/Rakesh_G_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none font-semibold transition-colors text-sm"
              >
                <Download size={16} />
                View Resume
              </a>
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none transition-colors"
                title="GitHub"
                aria-label="GitHub Profile (opens in new tab)"
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none transition-colors"
                title="LinkedIn"
                aria-label="LinkedIn Profile (opens in new tab)"
              >
                <LinkedInIcon size={18} />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none text-xs font-medium transition-colors"
                title="Copy email to clipboard"
                aria-label="Copy email address to clipboard"
              >
                {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} className="text-primary-light" />}
                <span aria-live="polite">{copied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-5 order-2 flex justify-center lg:justify-end items-center"
          >
            <div className="relative">
              <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl blur-2xl pointer-events-none" />
              <div className="relative p-1 rounded-3xl bg-gradient-to-br from-primary/60 via-accent/40 to-primary/60 shadow-2xl shadow-primary/20">
                <div className="rounded-[22px] overflow-hidden bg-dark-lighter aspect-square">
                  <img
                    src="/profile.jpg"
                    alt="Rakesh G — Data Analyst & AI Student"
                    className="w-64 sm:w-72 md:w-80 lg:w-[21rem] xl:w-[22rem] h-auto aspect-square object-cover object-center select-none"
                    loading="eager"
                    fetchPriority="high"
                    width={352}
                    height={352}
                  />
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.4 }}
                className="absolute -bottom-3 right-0 sm:-right-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl glass-card text-xs sm:text-sm font-medium text-white shadow-2xl border border-white/20 backdrop-blur-xl"
              >
                <span className="gradient-text font-semibold">AI & Data Science</span> Student
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Key Impact Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 sm:mt-12 pt-6 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="glass-card p-4 rounded-xl border border-white/5 text-center sm:text-left hover:border-primary/30 transition-colors">
            <div className="text-2xl sm:text-3xl font-bold font-heading gradient-text tabular-nums">9.22<span className="text-sm font-normal text-gray-400">/10</span></div>
            <div className="text-xs uppercase tracking-wider text-gray-400 mt-1 font-medium">Academic CGPA</div>
            <div className="text-[11px] text-gray-500 mt-0.5">Top Tier Performance</div>
          </div>
          <div className="glass-card p-4 rounded-xl border border-white/5 text-center sm:text-left hover:border-primary/30 transition-colors">
            <div className="text-2xl sm:text-3xl font-bold font-heading text-white tabular-nums">4+</div>
            <div className="text-xs uppercase tracking-wider text-gray-400 mt-1 font-medium">Core Projects</div>
            <div className="text-[11px] text-gray-500 mt-0.5">ML, Analytics & Full-Stack</div>
          </div>
          <div className="glass-card p-4 rounded-xl border border-white/5 text-center sm:text-left hover:border-primary/30 transition-colors">
            <div className="text-2xl sm:text-3xl font-bold font-heading gradient-text tabular-nums">7,000+</div>
            <div className="text-xs uppercase tracking-wider text-gray-400 mt-1 font-medium">Records Modeled</div>
            <div className="text-[11px] text-gray-500 mt-0.5">Customer Churn Analytics</div>
          </div>
          <div className="glass-card p-4 rounded-xl border border-white/5 text-center sm:text-left hover:border-primary/30 transition-colors">
            <div className="text-2xl sm:text-3xl font-bold font-heading text-white tabular-nums">1 Year</div>
            <div className="text-xs uppercase tracking-wider text-gray-400 mt-1 font-medium">Internship</div>
            <div className="text-[11px] text-gray-500 mt-0.5">The SSL Lock</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
