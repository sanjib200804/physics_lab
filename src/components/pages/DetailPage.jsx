import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Clock,
  Bookmark,
  Printer,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
} from 'lucide-react';
import { EXPERIMENTS_DATA } from '../../data/experimentsData';
import { TableOfContents } from '../detail/TableOfContents';
import { MobileSectionNav } from '../detail/MobileSectionNav';
import { InteractiveSetupDiagram } from '../detail/InteractiveSetupDiagram';
import { InteractiveObservationTable } from '../detail/InteractiveObservationTable';
import { ExperimentCard } from '../library/ExperimentCard';
import PNJunctionExperimentPage from '../experiments/pn-junction/PNJunctionExperimentPage';
import PlanckLEDExperimentPage from '../experiments/planck-led/PlanckLEDExperimentPage';

export const DetailPage = ({
  bookmarks = [],
  onToggleBookmark,
}) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');

  const experiment = useMemo(() => {
    return (
      EXPERIMENTS_DATA.find((e) => e.slug === slug || e.id === slug) ||
      EXPERIMENTS_DATA[0]
    );
  }, [slug]);

  const sections = useMemo(() => [
    { id: 'overview', title: 'Overview & Principle' },
    { id: 'apparatus', title: 'Apparatus Required' },
    { id: 'theory', title: 'Theory & Derivation' },
    { id: 'diagram', title: 'Setup Diagram' },
    { id: 'procedure', title: 'Step-by-step Procedure' },
    { id: 'observation', title: 'Observation Table' },
    { id: 'calculations', title: 'Calculations & Error' },
    { id: 'result', title: 'Experimental Result' },
    { id: 'precautions', title: 'Precautions & Safety' },
    { id: 'related', title: 'Related Practicals' },
  ], []);

  // Track scroll progress and active section
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      const scrollPos = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const navigateToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const related = EXPERIMENTS_DATA.filter((e) => e.id !== experiment.id).slice(0, 3);
  const isSaved = bookmarks.includes(experiment.id);

  // Route Experiment 17 directly to dedicated world-class interactive digital laboratory
  if (slug === 'pn-junction-diode' || slug === '17') {
    return (
      <PNJunctionExperimentPage
        bookmarks={bookmarks}
        onToggleBookmark={onToggleBookmark}
      />
    );
  }

  // Route Experiment 10 directly to dedicated Planck LED digital laboratory
  if (slug === 'planck-constant-led' || slug === '10') {
    return (
      <PlanckLEDExperimentPage
        bookmarks={bookmarks}
        onToggleBookmark={onToggleBookmark}
      />
    );
  }

  return (
    <div className="pt-20 pb-14 min-h-screen">
      
      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-black/5 dark:bg-white/10 z-50 no-print">
        <div
          className="h-full bg-gradient-to-r from-[#3569FF] to-[#8055ED] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation (matching reference: Home > Experiments > Title) */}
        <div className="flex items-center gap-2 text-xs text-[#77766F] font-scientific-mono mb-6 no-print">
          <Link
            to="/experiments"
            className="hover:text-[#3569FF] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Experiments</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#77766F]/50" />
          <Link
            to={`/topics/${experiment.topic}`}
            className="text-[#3569FF] font-medium hover:underline"
          >
            {experiment.topicLabel}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#77766F]/50" />
          <span className="text-[#15161A] dark:text-white truncate max-w-xs">{experiment.title}</span>
        </div>

        {/* Experiment Title & Header Bar (matching reference sheet) */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-black/5 dark:border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold text-[#3569FF] tracking-wider uppercase font-scientific-mono bg-[#3569FF]/10 border border-[#3569FF]/20">
                {experiment.topicLabel}
              </span>
              <span className="px-3 py-1 rounded-full text-xs text-[#77766F] font-scientific-mono bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10">
                {experiment.difficulty}
              </span>
              <span className="px-3 py-1 rounded-full text-xs text-[#77766F] font-scientific-mono flex items-center gap-1.5 bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10">
                <Clock className="w-3.5 h-3.5 text-[#3569FF]" />
                {experiment.duration}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight leading-tight">
              {experiment.title}
            </h1>
            <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] mt-2 max-w-3xl leading-relaxed">
              {experiment.tagline}
            </p>
          </div>

          <div className="flex items-center gap-3 no-print shrink-0">
            <button
              type="button"
              onClick={() => onToggleBookmark(experiment.id)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer bg-white dark:bg-[#141926] border ${
                isSaved
                  ? 'text-white bg-[#3569FF] border-[#3569FF]'
                  : 'text-[#15161A] dark:text-white border-black/10 dark:border-white/10 hover:border-[#3569FF]/40'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Bookmarked' : 'Bookmark'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="px-5 py-2.5 rounded-full bg-white dark:bg-[#141926] hover:bg-neutral-50 dark:hover:bg-[#1D2436] text-[#15161A] dark:text-white text-xs font-semibold flex items-center gap-2 border border-black/10 dark:border-white/10 shadow-2xs transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Mobile Compact Section Navigator */}
        <MobileSectionNav
          sections={sections}
          activeSection={activeSection}
          onNavigateSection={navigateToSection}
        />

        {/* Notebook Main Grid: Reading Column (8 cols) + Sticky TOC (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Main Reading Column */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Section 1: Visual Banner & 3 Metric Cards */}
            <section id="overview" className="scroll-mt-32 space-y-6">
              {/* Wide Apparatus Visual Banner (matching reference sheet top right) */}
              <div className="relative h-48 sm:h-64 lg:h-80 rounded-3xl overflow-hidden shadow-sm bg-slate-900 border border-black/10 dark:border-white/10">
                <img
                  src={experiment.image}
                  alt={experiment.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-sky-300 font-scientific-mono">
                      APPARATUS BENCH VIEW
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-sans mt-0.5">
                      {experiment.title}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs text-white/90 font-scientific-mono bg-white/20 backdrop-blur-md">
                    {experiment.category}
                  </span>
                </div>
              </div>

              {/* 3 Metric Highlight Cards (matching reference sheet: Aim, Apparatus, Principle) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl tactile-card">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono block mb-2">
                    Aim
                  </span>
                  <p className="text-xs text-[#15161A] dark:text-[#F3F0E8] leading-relaxed">
                    {experiment.aim}
                  </p>
                </div>

                <div className="p-5 rounded-2xl tactile-card">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#10B981] font-scientific-mono block mb-2">
                    Apparatus
                  </span>
                  <p className="text-xs text-[#15161A] dark:text-[#F3F0E8] leading-relaxed">
                    {experiment.apparatus.slice(0, 3).map((a) => a.name).join(', ')}...
                  </p>
                </div>

                <div className="p-5 rounded-2xl tactile-card">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8055ED] font-scientific-mono block mb-2">
                    Principle
                  </span>
                  <p className="text-xs text-[#15161A] dark:text-[#F3F0E8] leading-relaxed line-clamp-3">
                    {experiment.principle}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2: Apparatus Required */}
            <section id="apparatus" className="scroll-mt-32 space-y-4">
              <h3 className="text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
                Apparatus & Specifications
              </h3>
              <p className="text-sm text-[#77766F] dark:text-[#8E93A2]">
                Ensure all laboratory instruments are calibrated and verified prior to taking observations:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {experiment.apparatus.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl tactile-card flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
                    <div>
                      <h5 className="text-xs font-bold text-[#15161A] dark:text-white font-sans">
                        {item.name}
                      </h5>
                      <p className="text-[11px] text-[#77766F] font-scientific-mono mt-0.5">
                        {item.spec}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Theory & Mathematical Derivation */}
            <section id="theory" className="scroll-mt-32 space-y-5">
              <h3 className="text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
                Theoretical Background & Derivation
              </h3>

              <div className="tactile-card p-6 sm:p-8 rounded-3xl space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono mb-2.5">
                    Governing Equation
                  </h4>
                  <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 font-scientific-mono text-base sm:text-lg text-[#3569FF] text-center font-bold overflow-x-auto">
                    {experiment.theory.formula}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
                    Variable Definitions
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {experiment.theory.variables.map((v, i) => (
                      <div key={i} className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 font-scientific-mono">
                        <span className="font-bold text-[#3569FF] mr-2">{v.symbol}</span>
                        <span className="text-[#77766F] dark:text-[#8E93A2]">{v.meaning}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
                    Derivation from First Principles
                  </h4>
                  <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
                    {experiment.theory.derivation}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4: Experimental Diagram & Setup */}
            <section id="diagram" className="scroll-mt-32 space-y-4">
              <h3 className="text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
                Apparatus Setup & Ray Geometry
              </h3>
              <InteractiveSetupDiagram
                schematicType={experiment.schematicType}
              />
            </section>

            {/* Section 5: Step-by-Step Procedure */}
            <section id="procedure" className="scroll-mt-32 space-y-4">
              <h3 className="text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
                Experimental Procedure
              </h3>
              <p className="text-sm text-[#77766F] dark:text-[#8E93A2]">
                Perform the practical methodically in sequential order:
              </p>

              <div className="space-y-3">
                {experiment.procedure.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl tactile-card flex items-start gap-4"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] font-bold font-scientific-mono text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-[#15161A] dark:text-[#F3F0E8] leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: Observation Table & Data Logging */}
            <section id="observation" className="scroll-mt-32 space-y-4">
              <h3 className="text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
                Observation Table & Data Logging
              </h3>
              <InteractiveObservationTable experiment={experiment} />
            </section>

            {/* Section 7: Calculations & Statistical Analysis */}
            <section id="calculations" className="scroll-mt-32 space-y-4">
              <h3 className="text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
                Calculations & Statistical Analysis
              </h3>

              <div className="p-6 rounded-3xl tactile-card space-y-4 font-scientific-mono text-xs">
                <p className="text-sm text-[#77766F] dark:text-[#8E93A2] leading-relaxed font-sans">
                  {experiment.calculations.notes}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-black/5 dark:border-white/10">
                  <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5">
                    <span className="text-[10px] text-[#77766F] block">Experimental Mean</span>
                    <span className="text-sm font-bold text-[#3569FF]">
                      {experiment.calculations.meanG || 'Verified'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5">
                    <span className="text-[10px] text-[#77766F] block">Standard Literature Value</span>
                    <span className="text-sm font-bold text-[#15161A] dark:text-white">
                      {experiment.calculations.standardG || '9.81'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5">
                    <span className="text-[10px] text-[#77766F] block">Percentage Error</span>
                    <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {experiment.calculations.percentageError}%
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 8: Final Experimental Result */}
            <section id="result" className="scroll-mt-32 space-y-4">
              <h3 className="text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
                Experimental Result
              </h3>
              <div className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-[#15161A] dark:text-white text-sm sm:text-base leading-relaxed font-sans">
                <span className="font-bold text-emerald-700 dark:text-emerald-400 block mb-1 font-scientific-mono text-xs uppercase tracking-wider">
                  Verified Conclusion
                </span>
                {experiment.result}
              </div>
            </section>

            {/* Section 9: Precautions & Sources of Error */}
            <section id="precautions" className="scroll-mt-32 space-y-4">
              <h3 className="text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
                Laboratory Precautions & Sources of Error
              </h3>

              <div className="space-y-2.5">
                {experiment.precautions.map((p, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl tactile-card border border-amber-500/20 flex items-start gap-3 text-xs sm:text-sm text-[#15161A] dark:text-white"
                  >
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 10: Related Practicals */}
            <section id="related" className="scroll-mt-32 space-y-4 pt-6 border-t border-black/5 dark:border-white/10">
              <h3 className="text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
                Related Practicals
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((rel) => (
                  <ExperimentCard
                    key={rel.id}
                    experiment={rel}
                    variant="compact"
                    isBookmarked={bookmarks.includes(rel.id)}
                    onToggleBookmark={onToggleBookmark}
                    onSelect={(target) => navigate(`/experiments/${target}`)}
                  />
                ))}
              </div>
            </section>

          </div>

          {/* Sticky Secondary Table of Contents Column (4 cols) */}
          <div className="hidden lg:block lg:col-span-4 no-print">
            <TableOfContents
              sections={sections}
              activeSection={activeSection}
              onNavigateSection={navigateToSection}
              onPrint={handlePrint}
              isBookmarked={isSaved}
              onToggleBookmark={() => onToggleBookmark(experiment.id)}
            />
          </div>

        </div>

      </div>
    </div>
  );
};
