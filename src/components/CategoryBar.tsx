import React from 'react';
import { 
  Code, 
  Smartphone, 
  Layout, 
  Palette, 
  Sparkles, 
  Video, 
  Cpu, 
  TrendingUp, 
  Search, 
  Share2, 
  FileText, 
  Briefcase,
  Layers
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  Code: <Code className="w-4 h-4" />,
  Smartphone: <Smartphone className="w-4 h-4" />,
  Layout: <Layout className="w-4 h-4" />,
  Palette: <Palette className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Video: <Video className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
  TrendingUp: <TrendingUp className="w-4 h-4" />,
  Search: <Search className="w-4 h-4" />,
  Share2: <Share2 className="w-4 h-4" />,
  FileText: <FileText className="w-4 h-4" />,
  Briefcase: <Briefcase className="w-4 h-4" />,
};

export const CategoryBar: React.FC = () => {
  const { categories, selectedCategoryId, setSelectedCategoryId, setCurrentView } = useApp();

  return (
    <section className="py-10 bg-[#0B0B14] border-b border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-400" />
              <span>Explore Digital Marketplace</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-1">Select a category to discover top-rated global creators</p>
          </div>

          {selectedCategoryId && (
            <button
              onClick={() => setSelectedCategoryId(null)}
              className="text-xs font-bold text-amber-400 hover:text-amber-300 underline underline-offset-4 transition-colors"
            >
              Show All Categories
            </button>
          )}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {categories.map((cat) => {
            const isSelected = selectedCategoryId === cat.id;
            const icon = ICON_MAP[cat.iconName] || <Code className="w-4 h-4" />;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (isSelected) {
                    setSelectedCategoryId(null);
                  } else {
                    setSelectedCategoryId(cat.id);
                    setCurrentView('categories');
                  }
                }}
                className={`flex flex-col items-start p-3.5 rounded-2xl border text-left transition-all duration-300 group ${
                  isSelected 
                    ? 'bg-amber-500/20 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.25)]' 
                    : 'bg-[#12121E] border-amber-500/15 hover:border-amber-400/50 hover:bg-[#18182A]'
                }`}
              >
                <div className={`p-2 rounded-xl mb-2.5 transition-colors ${
                  isSelected ? 'bg-amber-400 text-zinc-950 font-bold' : 'bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20'
                }`}>
                  {icon}
                </div>

                <span className={`text-xs font-bold line-clamp-1 ${isSelected ? 'text-amber-300' : 'text-zinc-200 group-hover:text-amber-300'}`}>
                  {cat.name}
                </span>

                <span className="text-[10px] text-zinc-400 mt-1">
                  {cat.serviceCount}+ services
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
