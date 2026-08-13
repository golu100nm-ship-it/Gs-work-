import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  Wand2,
  Image as ImageIcon
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Service } from '../types';

export const CreateServiceModal: React.FC = () => {
  const { categories, addService, setCurrentView, currentUser, formatCurrency } = useApp();

  const [category, setCategory] = useState<string>('UI/UX Design');
  const [topic, setTopic] = useState<string>('Luxury Dark Mode Dashboard');
  const [title, setTitle] = useState<string>('I will design an ultra-luxury dark mode dashboard interface in Figma');
  const [price, setPrice] = useState<number>(750);
  const [deliveryDays, setDeliveryDays] = useState<number>(5);
  const [description, setDescription] = useState<string>(
    '## Executive Overview\nBespoke gold-accented UI design system crafted for high-growth tech brands and SaaS platforms.'
  );
  const [includedFeatures, setIncludedFeatures] = useState<string[]>([
    'High-Fidelity Figma Source File',
    'Responsive Mobile Layouts',
    'Interactive Prototype',
    'Commercial Usage License'
  ]);
  const [newFeature, setNewFeature] = useState<string>('');
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);
  const [generatedTitles, setGeneratedTitles] = useState<string[]>([]);

  // Call Gemini AI Endpoint to auto-generate full service spec
  const handleAiGenerateService = async () => {
    setIsGeneratingAi(true);
    try {
      const res = await fetch('/api/ai/generate-service', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, topic })
      });
      const data = await res.json();
      if (data.title) setTitle(data.title);
      if (data.description) setDescription(data.description);
      if (data.suggestedPrice) setPrice(data.suggestedPrice);
      if (data.deliveryDays) setDeliveryDays(data.deliveryDays);
      if (data.includedFeatures) setIncludedFeatures(data.includedFeatures);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Call Gemini AI Title Generator
  const handleAiGenerateTitles = async () => {
    try {
      const res = await fetch('/api/ai/generate-title', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keywords: topic, category })
      });
      const data = await res.json();
      if (data.titles) setGeneratedTitles(data.titles);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setIncludedFeatures([...includedFeatures, newFeature.trim()]);
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (idx: number) => {
    setIncludedFeatures(includedFeatures.filter((_, i) => i !== idx));
  };

  const handleSubmitService = (e: React.FormEvent) => {
    e.preventDefault();

    const newService: Service = {
      id: `srv-${Date.now()}`,
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category,
      price,
      rating: 5.0,
      reviewsCount: 1,
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      sellerAvatar: currentUser.avatar,
      sellerLevel: currentUser.sellerLevel || 'Pro Verified',
      sellerCountry: currentUser.country || 'Global',
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      ],
      description,
      deliveryDays,
      revisions: 3,
      includedFeatures,
      isFeatured: true,
      isAiPowered: true,
      tags: [category, 'GS Work', 'Pro'],
      salesCount: 0,
    };

    addService(newService);
    setCurrentView('seller-dashboard');
  };

  return (
    <div className="py-10 bg-[#08080C] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentView('seller-dashboard')}
            className="flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Studio</span>
          </button>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Gemini AI Studio Assisted</span>
          </div>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmitService} className="p-8 rounded-3xl bg-[#0E0E18] border border-amber-500/30 space-y-8 shadow-2xl">
          
          <div>
            <h1 className="text-2xl font-black text-white">Create New Digital Service</h1>
            <p className="text-xs text-zinc-400 mt-1">Publish a high-converting offer to global buyers on GS WORK</p>
          </div>

          {/* AI One-Click Auto Generator Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-amber-600/15 border border-amber-500/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Wand2 className="w-4 h-4 text-amber-400" /> AI Instant Service Architect
              </span>
              <span className="text-[10px] text-zinc-400 font-mono">Gemini 3.6 Flash Engine</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase">Select Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#141424] text-white text-xs rounded-xl p-2.5 border border-zinc-800 mt-1"
                >
                  {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 font-bold uppercase">Service Topic / Keyword</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. AI Agent framework, Webflow SaaS, 3D Logo"
                  className="w-full bg-[#141424] text-white text-xs rounded-xl p-2.5 border border-zinc-800 mt-1"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={handleAiGenerateService}
                disabled={isGeneratingAi}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-black text-xs shadow-md hover:shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isGeneratingAi ? 'Generating Full Proposal...' : 'AI Generate Entire Service'}</span>
              </button>

              <button
                type="button"
                onClick={handleAiGenerateTitles}
                className="px-4 py-2 rounded-xl bg-[#141424] text-amber-300 font-bold text-xs border border-amber-500/30 hover:border-amber-400"
              >
                AI Suggest Titles
              </button>
            </div>

            {/* Generated Titles Suggestions */}
            {generatedTitles.length > 0 && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[10px] font-bold text-amber-400 uppercase">Suggested AI Titles:</p>
                {generatedTitles.map((t, i) => (
                  <div 
                    key={i} 
                    onClick={() => setTitle(t)}
                    className="p-2 rounded-lg bg-[#0E0E18] border border-zinc-800 hover:border-amber-400 text-xs text-zinc-200 cursor-pointer transition-colors"
                  >
                    {t}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-1">
                Service Title ("I will...")
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full bg-[#141424] text-white font-bold text-sm rounded-xl p-3.5 border border-zinc-800 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-1">
                  Starting Price (USD $)
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  required
                  className="w-full bg-[#141424] text-white font-bold text-sm rounded-xl p-3.5 border border-zinc-800 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-1">
                  Delivery Time (Days)
                </label>
                <input
                  type="number"
                  value={deliveryDays}
                  onChange={(e) => setDeliveryDays(Number(e.target.value))}
                  required
                  className="w-full bg-[#141424] text-white font-bold text-sm rounded-xl p-3.5 border border-zinc-800 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-1">
                Service Description (Markdown Formatted)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="w-full h-40 bg-[#141424] text-white text-xs rounded-xl p-3.5 border border-zinc-800 focus:border-amber-400 focus:outline-none leading-relaxed"
              />
            </div>

            {/* Included Deliverables */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-amber-300 uppercase tracking-wider block">
                Included Deliverables
              </label>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Figma Source File, Commercial Rights"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  className="flex-1 bg-[#141424] text-white text-xs rounded-xl p-3 border border-zinc-800"
                />
                <button
                  type="button"
                  onClick={handleAddFeature}
                  className="px-4 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl"
                >
                  Add
                </button>
              </div>

              <div className="space-y-1.5 pt-2">
                {includedFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-[#141424] border border-zinc-800 text-xs text-zinc-200">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {feat}
                    </span>
                    <button type="button" onClick={() => handleRemoveFeature(idx)} className="text-zinc-500 hover:text-red-400">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-zinc-950 font-black text-sm tracking-wide shadow-[0_0_25px_rgba(245,158,11,0.35)] transition-all"
          >
            Publish Service to Marketplace
          </button>

        </form>

      </div>
    </div>
  );
};
