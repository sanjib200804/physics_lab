import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Atom,
  ArrowRight,
  Bookmark,
  Search,
  SlidersHorizontal,
  Compass,
  Eye,
  Zap,
  Magnet,
  Activity,
  Sun,
  Moon,
  CheckCircle2,
  Share2,
  FileText,
  Clock,
  Sparkles,
  ChevronDown,
  X,
  Play,
} from 'lucide-react';
import { EXPERIMENTS_DATA } from '../../data/experimentsData';
import { ExperimentCard } from '../library/ExperimentCard';

export const ComponentsPage = ({ bookmarks = [], onToggleBookmark, onQuickView }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [activeStep, setActiveStep] = useState(2);
  const [activeFilter, setActiveFilter] = useState('All Topics');
  const [searchInput, setSearchInput] = useState('');
  const [sortOption, setSortOption] = useState('Newest');

  const sampleExperiment = EXPERIMENTS_DATA[0]; // Simple Pendulum

  const filterTabs = ['All Topics', 'Mechanics', 'Optics', 'Electricity', 'Magnetism', 'Waves'];
  const contentTabs = ['Overview', 'Theory', 'Procedure', 'Apparatus'];

  const observationData = [
    { sno: 1, length: '60.0', time: '31.1', period: '1.55', g: '9.82' },
    { sno: 2, length: '70.0', time: '33.6', period: '1.68', g: '9.80' },
    { sno: 3, length: '80.0', time: '35.9', period: '1.79', g: '9.83' },
    { sno: 4, length: '90.0', time: '38.1', period: '1.90', g: '9.81' },
    { sno: 5, length: '100.0', time: '40.2', period: '2.01', g: '9.79' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      
      {/* Editorial Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#15161A] text-white text-[11px] font-bold tracking-wider uppercase font-scientific-mono">
          <span>COMPONENTS & UI ELEMENTS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#15161A] dark:text-white">
          PHYSICA Design System
        </h1>
        <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] max-w-2xl leading-relaxed">
          The reference-matched atomic design library powering the PHYSICA observatory. Built with warm ivory (#F3F0E8), tactile micro-surfaces, scientific typography, and responsive interaction tokens.
        </p>
      </div>

      {/* 1. Buttons Row */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#FBFAF6] dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
            Buttons & Interactive Actions
          </h2>
          <span className="text-xs text-[#77766F]">Pills, borders & state variants</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center">
          
          {/* Primary Pill Button */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Primary Button</span>
            <div>
              <button
                type="button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] text-xs font-semibold shadow-sm transition-all duration-200 cursor-pointer active:scale-95"
              >
                <span>Primary Button</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Secondary Bordered Button */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Secondary Button</span>
            <div>
              <button
                type="button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-transparent hover:bg-black/5 dark:hover:bg-white/5 border border-black/20 dark:border-white/20 text-[#15161A] dark:text-white text-xs font-semibold transition-all duration-200 cursor-pointer active:scale-95"
              >
                <span>Secondary Button</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Circle Action Button */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Circular Action</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Action arrow"
                className="w-10 h-10 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] flex items-center justify-center hover:scale-105 transition-transform duration-200 cursor-pointer shadow-sm"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Secondary action arrow"
                className="w-10 h-10 rounded-full border border-black/20 dark:border-white/20 flex items-center justify-center text-[#15161A] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Hover State Variant */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Hover State</span>
            <div>
              <button
                type="button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3569FF] text-white text-xs font-semibold shadow-md shadow-[#3569FF]/20 cursor-pointer"
              >
                <span>Hover State</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Active State Variant */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Active State</span>
            <div>
              <button
                type="button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8055ED] text-white text-xs font-semibold shadow-sm cursor-pointer"
              >
                <span>Active State</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Glass Button */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Glass Button</span>
            <div>
              <button
                type="button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/15 text-[#15161A] dark:text-white text-xs font-semibold shadow-sm hover:bg-white dark:hover:bg-white/20 transition-all cursor-pointer"
              >
                <span>Glass Button</span>
                <Sparkles className="w-4 h-4 text-[#3569FF]" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Icons Showcase */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#FBFAF6] dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
            Scientific & Interface Glyphs
          </h2>
          <span className="text-xs text-[#77766F]">Lucide vector icon library</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-4">
          {[
            { icon: Atom, label: 'Atom' },
            { icon: Compass, label: 'Compass' },
            { icon: Eye, label: 'Optics' },
            { icon: Zap, label: 'Electric' },
            { icon: Magnet, label: 'Magnet' },
            { icon: Activity, label: 'Waves' },
            { icon: Bookmark, label: 'Bookmark' },
            { icon: Search, label: 'Search' },
            { icon: SlidersHorizontal, label: 'Filters' },
            { icon: Sparkles, label: 'Featured' },
            { icon: Sun, label: 'Light' },
            { icon: Moon, label: 'Dark' },
            { icon: Clock, label: 'Clock' },
            { icon: FileText, label: 'Sheet' },
            { icon: CheckCircle2, label: 'Verified' },
            { icon: Share2, label: 'Share' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white dark:bg-[#0D111A] border border-black/5 dark:border-white/5 hover:border-[#3569FF]/50 transition-all group"
              >
                <Icon className="w-5 h-5 text-[#15161A] dark:text-white group-hover:text-[#3569FF] group-hover:scale-110 transition-all" />
                <span className="text-[10px] font-scientific-mono text-[#77766F] mt-2 truncate w-full text-center">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Badges Row */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#FBFAF6] dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
            Scientific Badges & Status Tags
          </h2>
          <span className="text-xs text-[#77766F]">Topics, difficulty, and curation</span>
        </div>

        <div className="space-y-5">
          {/* Topic Pills */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Subject Categories</span>
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3569FF]/10 text-[#3569FF] border border-[#3569FF]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3569FF]" />
                Mechanics
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#8055ED]/10 text-[#8055ED] border border-[#8055ED]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8055ED]" />
                Optics
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                Electricity
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                Magnetism
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
                Waves
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#6366F1]/10 text-[#6366F1] border border-[#6366F1]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6366F1]" />
                Modern Physics
              </span>
            </div>
          </div>

          {/* Difficulty and Status Badges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Difficulty Tiers</span>
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#10B981]/15 text-[#059669] dark:text-[#10B981] border border-[#10B981]/30">
                  Easy
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#D97706]/15 text-[#D97706] border border-[#D97706]/30">
                  Medium
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E11D48]/15 text-[#E11D48] border border-[#E11D48]/30">
                  Hard
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Curation & Status</span>
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#8055ED] text-white shadow-2xs">
                  Featured
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#06B6D4]/15 text-[#0891B2] dark:text-[#06B6D4] border border-[#06B6D4]/30">
                  New
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neutral-200 dark:bg-neutral-800 text-[#77766F] border border-black/10 dark:border-white/10">
                  Draft
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Input & Search Controls */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#FBFAF6] dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
            Input, Search & Filter Controls
          </h2>
          <span className="text-xs text-[#77766F]">Forms and library navigation</span>
        </div>

        <div className="space-y-6">
          {/* Search Input Bar */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Interactive Search Input</span>
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#77766F]" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search experiments, topics, keywords..."
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white dark:bg-[#0D111A] border border-black/10 dark:border-white/10 text-sm text-[#15161A] dark:text-white placeholder-[#77766F] focus:outline-none focus:ring-2 focus:ring-[#3569FF]"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#77766F] hover:text-[#15161A] dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills Row */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Category Filter Pills</span>
            <div className="flex flex-wrap gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeFilter === tab
                      ? 'bg-[#3569FF] text-white shadow-sm'
                      : 'bg-white dark:bg-[#0D111A] text-[#77766F] hover:text-[#15161A] dark:hover:text-white border border-black/10 dark:border-white/10'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Select and Sort Controls */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Dropdown Selectors</span>
            <div className="flex flex-wrap gap-3">
              <div className="relative">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="appearance-none pl-4 pr-9 py-2 rounded-full bg-white dark:bg-[#0D111A] border border-black/10 dark:border-white/10 text-xs font-semibold text-[#15161A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3569FF] cursor-pointer"
                >
                  <option value="Newest">Sort: Newest</option>
                  <option value="Popular">Sort: Most Popular</option>
                  <option value="Duration">Sort: Shortest Duration</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#77766F] pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  defaultValue="All"
                  className="appearance-none pl-4 pr-9 py-2 rounded-full bg-white dark:bg-[#0D111A] border border-black/10 dark:border-white/10 text-xs font-semibold text-[#15161A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3569FF] cursor-pointer"
                >
                  <option value="All">Difficulty: All</option>
                  <option value="Easy">Difficulty: Easy</option>
                  <option value="Medium">Difficulty: Medium</option>
                  <option value="Hard">Difficulty: Hard</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#77766F] pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Cards Preview */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#FBFAF6] dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
            Tactile Experiment Cards
          </h2>
          <span className="text-xs text-[#77766F]">Interactive card component</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Editorial Card</span>
            <ExperimentCard
              experiment={sampleExperiment}
              variant="editorial"
              isBookmarked={bookmarks.includes(sampleExperiment.id)}
              onToggleBookmark={onToggleBookmark}
              onSelect={() => {}}
              onQuickView={() => onQuickView && onQuickView(sampleExperiment)}
            />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Compact Card</span>
            <ExperimentCard
              experiment={EXPERIMENTS_DATA[1] || sampleExperiment}
              variant="compact"
              isBookmarked={bookmarks.includes(EXPERIMENTS_DATA[1]?.id)}
              onToggleBookmark={onToggleBookmark}
              onSelect={() => {}}
              onQuickView={() => onQuickView && onQuickView(EXPERIMENTS_DATA[1] || sampleExperiment)}
            />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Feature Card</span>
            <ExperimentCard
              experiment={EXPERIMENTS_DATA[2] || sampleExperiment}
              variant="feature"
              isBookmarked={bookmarks.includes(EXPERIMENTS_DATA[2]?.id)}
              onToggleBookmark={onToggleBookmark}
              onSelect={() => {}}
              onQuickView={() => onQuickView && onQuickView(EXPERIMENTS_DATA[2] || sampleExperiment)}
            />
          </div>
        </div>
      </section>

      {/* 6. Navigation Showcase */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#FBFAF6] dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
            Navigation Patterns
          </h2>
          <span className="text-xs text-[#77766F]">Desktop header & mobile dock</span>
        </div>

        <div className="space-y-6">
          {/* Desktop Bar Mockup */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Desktop Glass Navigation Bar</span>
            <div className="p-4 rounded-3xl bg-white/70 dark:bg-[#0D111A]/80 border border-black/10 dark:border-white/10 shadow-sm flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#15161A] dark:bg-white flex items-center justify-center text-white dark:text-[#15161A]">
                  <Atom className="w-4 h-4" />
                </div>
                <span className="font-extrabold tracking-wider text-sm font-sans uppercase">PHYSICA</span>
              </div>

              <div className="hidden md:flex items-center gap-1 bg-white/80 dark:bg-[#141926]/80 px-3 py-1 rounded-full border border-black/10 dark:border-white/10">
                <span className="px-3 py-1 rounded-full text-xs font-semibold text-[#15161A] dark:text-white bg-black/5 dark:bg-white/10">
                  Home
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold text-[#77766F]">About</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold text-[#77766F]">Experiments</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold text-[#77766F]">Topics</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold text-[#77766F]">Resources</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 text-[#77766F]">
                  <Search className="w-3.5 h-3.5" />
                </div>
                <button
                  type="button"
                  className="px-4 py-1.5 rounded-full bg-[#15161A] text-white text-xs font-semibold"
                >
                  Explore
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Bottom Dock Mockup */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Mobile Floating Bottom Dock</span>
            <div className="p-4 rounded-3xl bg-neutral-100 dark:bg-[#0D111A] border border-black/5 dark:border-white/5 flex justify-center">
              <div className="flex items-center justify-between gap-1 px-4 py-2.5 rounded-full bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-lg w-full max-w-sm">
                <div className="flex-1 flex flex-col items-center text-[#3569FF]">
                  <Atom className="w-4 h-4" />
                  <span className="text-[9px] font-bold mt-0.5">Home</span>
                </div>
                <div className="flex-1 flex flex-col items-center text-[#77766F]">
                  <Search className="w-4 h-4" />
                  <span className="text-[9px] font-semibold mt-0.5">Search</span>
                </div>
                <div className="flex-1 flex flex-col items-center text-[#77766F]">
                  <Compass className="w-4 h-4" />
                  <span className="text-[9px] font-semibold mt-0.5">Lab</span>
                </div>
                <div className="flex-1 flex flex-col items-center text-[#77766F] relative">
                  <Bookmark className="w-4 h-4" />
                  <span className="text-[9px] font-semibold mt-0.5">Saved</span>
                  <span className="absolute -top-1 right-3 w-3 h-3 bg-[#3569FF] text-white text-[7px] font-bold rounded-full flex items-center justify-center">
                    2
                  </span>
                </div>
                <div className="flex-1 flex flex-col items-center text-[#77766F]">
                  <SlidersHorizontal className="w-4 h-4" />
                  <span className="text-[9px] font-semibold mt-0.5">Menu</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Tabs & Progress Stepper */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#FBFAF6] dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
            Tabs & Progress Indicators
          </h2>
          <span className="text-xs text-[#77766F]">Section switching & step guidance</span>
        </div>

        <div className="space-y-8">
          {/* Section Tabs */}
          <div className="space-y-2">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">Section Navigation Tabs</span>
            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white dark:bg-[#0D111A] border border-black/10 dark:border-white/10 max-w-md">
              {contentTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-1.5 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === tab
                      ? 'bg-[#15161A] text-white dark:bg-white dark:text-[#15161A] shadow-xs'
                      : 'text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Stepper Progress */}
          <div className="space-y-3">
            <span className="text-[11px] font-scientific-mono text-[#77766F] uppercase">
              How It Works Stepper (Click steps to test)
            </span>
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0D111A] border border-black/5 dark:border-white/5">
              <div className="flex items-center justify-between relative">
                {/* Connecting Line */}
                <div className="absolute top-4 left-6 right-6 h-0.5 bg-black/10 dark:bg-white/10 -z-0" />

                {[1, 2, 3, 4, 5].map((step) => {
                  const isCompleted = step < activeStep;
                  const isCurrent = step === activeStep;

                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setActiveStep(step)}
                      className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
                    >
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                          isCurrent
                            ? 'bg-[#3569FF] text-white ring-4 ring-[#3569FF]/20 scale-110 shadow-md'
                            : isCompleted
                            ? 'bg-[#15161A] dark:bg-white text-white dark:text-[#15161A]'
                            : 'bg-white dark:bg-[#141926] text-[#77766F] border border-black/20 dark:border-white/20'
                        }`}
                      >
                        {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : step}
                      </div>
                      <span className="text-[10px] font-scientific-mono text-[#77766F] mt-2 hidden sm:block">
                        Step 0{step}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Scientific Data Table */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#FBFAF6] dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
            Scientific Observation Table
          </h2>
          <span className="text-xs text-[#77766F]">Structured numerical recording</span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#EAE6DD]/60 dark:bg-[#0D111A] text-[#15161A] dark:text-white border-b border-black/10 dark:border-white/10">
                <th className="py-3 px-4 font-bold font-scientific-mono w-16">S.No</th>
                <th className="py-3 px-4 font-bold">Length L (cm)</th>
                <th className="py-3 px-4 font-bold">Time for 20 osc (s)</th>
                <th className="py-3 px-4 font-bold">Period T (s)</th>
                <th className="py-3 px-4 font-bold text-right">g (m/s²)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5 bg-white dark:bg-[#141926]">
              {observationData.map((row) => (
                <tr key={row.sno} className="hover:bg-black/2 dark:hover:bg-white/2 transition-colors">
                  <td className="py-2.5 px-4 font-scientific-mono text-[#77766F]">{row.sno}</td>
                  <td className="py-2.5 px-4 font-scientific-mono font-medium">{row.length}</td>
                  <td className="py-2.5 px-4 font-scientific-mono text-[#77766F]">{row.time}</td>
                  <td className="py-2.5 px-4 font-scientific-mono font-bold text-[#3569FF]">{row.period}</td>
                  <td className="py-2.5 px-4 font-scientific-mono font-bold text-right text-[#10B981]">
                    {row.g}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 9. Modal / Dialog Preview */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#FBFAF6] dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
            Modal & Dialog System
          </h2>
          <span className="text-xs text-[#77766F]">Accessible overlay sheet</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#15161A] dark:text-white">
              Quick View Practical Inspector
            </h3>
            <p className="text-xs text-[#77766F] leading-relaxed">
              Provides students and researchers an immediate overview of aim, governing theory, and required apparatus before jumping into the full interactive laboratory.
            </p>
            <button
              type="button"
              onClick={() => onQuickView && onQuickView(sampleExperiment)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3569FF] hover:bg-[#2853d9] text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
            >
              <span>Launch Live Quick View</span>
              <Play className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Embedded Dialog Preview Card */}
          <div className="p-5 rounded-3xl bg-white dark:bg-[#0D111A] border border-black/10 dark:border-white/10 shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-3">
              <span className="text-xs font-bold font-sans">Quick View Preview</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#3569FF]/10 text-[#3569FF] font-semibold">
                Mechanics
              </span>
            </div>
            <div className="space-y-1.5">
              <h4 className="text-sm font-bold text-[#15161A] dark:text-white">
                Pendulum and Gravity
              </h4>
              <p className="text-xs text-[#77766F] line-clamp-2">
                Determine the acceleration due to gravity using a simple pendulum and time period measurements.
              </p>
            </div>
            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs font-scientific-mono text-[#77766F]">20 min duration</span>
              <Link
                to={`/experiments/${sampleExperiment.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3569FF] hover:underline"
              >
                <span>View Full Experiment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
