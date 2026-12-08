import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Copy, Search } from 'lucide-react';
import { RESOURCE_GUIDES } from '../../data/experimentsData';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export const ResourcesPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedValue, setCopiedValue] = useState(null);

  const filteredGuides = useMemo(() => {
    if (!searchQuery.trim()) return RESOURCE_GUIDES;
    const q = searchQuery.toLowerCase();
    return RESOURCE_GUIDES.map((guide) => ({
      ...guide,
      items: (guide.items || []).filter(
        (item) =>
          item.label?.toLowerCase().includes(q) ||
          item.value?.toLowerCase().includes(q)
      ),
    })).filter(
      (guide) =>
        guide.title?.toLowerCase().includes(q) ||
        (guide.items && guide.items.length > 0)
    );
  }, [searchQuery]);

  const handleCopy = (val) => {
    navigator.clipboard.writeText(val);
    setCopiedValue(val);
    setTimeout(() => setCopiedValue(null), 1800);
  };

  return (
    <div className="pt-28 pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      {/* Compact SaaS Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#3569FF] font-scientific-mono block mb-1.5">
            Reference
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#15161A] dark:text-white tracking-tight">
            Resources
          </h1>
          <p className="text-sm text-[#77766F] dark:text-[#8E93A2] mt-1">
            Formulas, constants, and quick-copy laboratory references.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#77766F]" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search formulas or constants..."
            className="pl-9 rounded-full bg-white dark:bg-[#141926] border-black/10 dark:border-white/10"
          />
        </div>
      </div>

      {/* Resources Tabs or Clean Empty State */}
      {filteredGuides.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/15 dark:border-white/15 p-12 text-center">
          <BookOpen className="w-8 h-8 text-[#3569FF] mx-auto mb-3 opacity-80" />
          <h2 className="text-base font-bold text-[#15161A] dark:text-white">
            No resources available yet
          </h2>
          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] mt-1 max-w-md mx-auto">
            {searchQuery
              ? 'No reference items match your search.'
              : 'Add your real resource guides to src/data/experimentsData.js to display them here.'}
          </p>
        </div>
      ) : (
        <Tabs defaultValue={filteredGuides[0].id} className="w-full">
          <TabsList className="mb-6 flex-wrap h-auto gap-1 bg-neutral-100 dark:bg-[#141926] p-1 rounded-xl">
            {filteredGuides.map((guide) => (
              <TabsTrigger key={guide.id} value={guide.id} className="rounded-lg text-xs cursor-pointer">
                {guide.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {filteredGuides.map((guide) => (
            <TabsContent key={guide.id} value={guide.id}>
              <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
                <CardHeader className="pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <CardTitle className="text-lg font-bold text-[#15161A] dark:text-white">
                      {guide.title}
                    </CardTitle>
                    {guide.subtitle && (
                      <p className="text-xs text-[#77766F] dark:text-[#8E93A2] mt-0.5">
                        {guide.subtitle}
                      </p>
                    )}
                  </div>
                  {guide.slug && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/experiments/${guide.slug}`)}
                      className="rounded-full text-xs self-start sm:self-auto cursor-pointer shrink-0"
                    >
                      <span>Open Experiment</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  )}
                </CardHeader>
                <CardContent className="space-y-2">
                  {(guide.items || []).map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/10"
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-[#15161A] dark:text-white block">
                          {item.label}
                        </span>
                        <code className="text-xs font-scientific-mono text-[#3569FF] break-all">
                          {item.value}
                        </code>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(item.value)}
                        aria-label={`Copy ${item.label}`}
                        className="p-2 rounded-lg border border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedValue === item.value ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
};
