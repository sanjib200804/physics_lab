import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Atom } from 'lucide-react';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-28 pb-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[75vh] flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-3xl bg-white dark:bg-[#141926] shadow-sm border border-black/10 dark:border-white/10 flex items-center justify-center text-[#3569FF] mb-6">
        <Atom className="w-8 h-8 animate-spin" style={{ animationDuration: '18s' }} />
      </div>

      <span className="text-xs font-bold uppercase tracking-widest text-[#3569FF] font-scientific-mono mb-2">
        ERROR 404 • UNKNOWN TRAJECTORY
      </span>

      <h1 className="text-4xl sm:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight mb-4">
        Coordinates Not Found
      </h1>

      <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] max-w-md mx-auto leading-relaxed mb-8">
        The requested path lies outside the known experimental space of our laboratory. Return to the observatory home or explore the experiment library.
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-full bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/experiments')}
          className="px-6 py-3 rounded-full bg-white dark:bg-[#141926] text-[#15161A] dark:text-white text-xs font-semibold border border-black/10 dark:border-white/10 hover:bg-neutral-50 dark:hover:bg-[#1D2436] cursor-pointer"
        >
          <span>Experiment Library</span>
        </button>
      </div>
    </div>
  );
};
