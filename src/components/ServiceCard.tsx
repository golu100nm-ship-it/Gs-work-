import React from 'react';
import { Star, Heart, ShieldCheck, Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import { Service } from '../types';
import { useApp } from '../context/AppContext';

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const { 
    setSelectedService, 
    setCurrentView, 
    favorites, 
    toggleFavorite, 
    formatCurrency 
  } = useApp();

  const isFav = favorites.includes(service.id);

  const handleClick = () => {
    setSelectedService(service);
    setCurrentView('service-detail');
  };

  return (
    <div 
      className="group relative flex flex-col bg-[#0E0E18] rounded-2xl border border-amber-500/20 hover:border-amber-400/60 overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
      onClick={handleClick}
    >
      {/* Featured Badge */}
      {service.isFeatured && (
        <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-extrabold text-[10px] uppercase tracking-wider shadow-md flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-zinc-950 fill-zinc-950" />
          <span>Featured</span>
        </div>
      )}

      {/* Favorite Toggle Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(service.id);
        }}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md border transition-all ${
          isFav 
            ? 'bg-amber-500/20 border-amber-400 text-amber-400' 
            : 'bg-zinc-950/60 border-zinc-700/60 text-zinc-400 hover:text-amber-300 hover:border-amber-500/50'
        }`}
      >
        <Heart className={`w-4 h-4 ${isFav ? 'fill-amber-400 text-amber-400' : ''}`} />
      </button>

      {/* Thumbnail Image */}
      <div className="relative h-48 w-full overflow-hidden bg-zinc-900">
        <img
          src={service.thumbnail}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E18] via-transparent to-transparent opacity-80" />
      </div>

      {/* Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div>
          {/* Seller Header */}
          <div className="flex items-center gap-2.5 mb-2.5">
            <img
              src={service.sellerAvatar}
              alt={service.sellerName}
              className="w-7 h-7 rounded-full object-cover ring-1 ring-amber-500/40"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-zinc-200 truncate group-hover:text-amber-300 transition-colors">
                  {service.sellerName}
                </span>
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              </div>
              <span className="text-[10px] text-amber-400/90 font-medium tracking-wide">
                {service.sellerLevel}
              </span>
            </div>
          </div>

          {/* Service Title */}
          <h3 className="text-sm font-semibold text-zinc-100 line-clamp-2 leading-snug group-hover:text-amber-200 transition-colors">
            {service.title}
          </h3>
        </div>

        {/* Rating & Sales */}
        <div className="flex items-center justify-between text-xs pt-2 border-t border-zinc-800/80">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="font-bold text-amber-300">{service.rating.toFixed(2)}</span>
            <span className="text-zinc-500">({service.reviewsCount})</span>
          </div>

          <div className="flex items-center gap-1 text-zinc-400 text-[11px]">
            <Clock className="w-3 h-3 text-amber-400/80" />
            <span>{service.deliveryDays}d delivery</span>
          </div>
        </div>

        {/* Price Tag Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80">
          <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">
            Starting At
          </span>
          <span className="text-lg font-black bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
            {formatCurrency(service.price)}
          </span>
        </div>

      </div>
    </div>
  );
};
