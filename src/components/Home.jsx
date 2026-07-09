import { useRef, useLayoutEffect, useState } from "react";
import { Search, SlidersHorizontal, ChevronDown, Star, Plus } from 'lucide-react';
import StatusBar from './StatusBar.jsx';
import BottomNav from './BottomNav.jsx';
import { categories, coffees } from '../data/coffees.js';
import Banner1 from '../assets/Banner 1.png';

export default function Home({ onSelectCoffee, onAddToBag, bagCount }) {
  const [activeCategory, setActiveCategory] = useState('All Coffee');
  const scrollRef = useRef(null);

  useLayoutEffect(() => {
    // Reset the inner scrollable container
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    // Reset the actual browser window/document scroll too,
    // in case the outer frame isn't fully height-constrained
    // on the deployed (mobile) viewport.
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="h-full w-full flex flex-col bg-cream">
      {/* Dark header */}
      <div className="bg-ink-900 rounded-b-[28px] pb-6">
        <StatusBar dark />

        <div className="px-6 pt-1">
          <p className="text-neutral-400 text-xs">Location</p>
          <button className="mt-1 flex items-center gap-1 text-white font-semibold text-[15px]">
            Bilzen, Tanjungbalai
            <ChevronDown size={16} />
          </button>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 flex items-center gap-2 bg-ink-700 rounded-xl px-4 py-3">
              <Search size={18} className="text-neutral-400" />
              <input
                type="text"
                placeholder="Search coffee"
                className="bg-transparent outline-none text-white placeholder:text-neutral-400 text-sm w-full"
              />
            </div>
            <button
              className="shrink-0 w-11 h-11 rounded-xl bg-brand-500 flex items-center justify-center"
              aria-label="Filter"
            >
              <SlidersHorizontal size={18} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable body */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar px-6 pb-4">
        {/* Promo banner */}
        <div className="mt-5 relative h-44 overflow-hidden rounded-2xl">
          {/* Background Image */}
          <img
            src={Banner1}
            alt="Promo Coffee"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Text */}
          <div className="relative z-10 flex flex-col justify-center h-full px-6">
            <span className="inline-block w-fit bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-md">
              Promo
            </span>

            <h2 className="mt-3 text-white text-3xl font-bold leading-tight max-w-[65%]">
              Buy one get one FREE
            </h2>
          </div>
        </div>

        {/* Categories */}
        <div className="mt-5 flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-brand-500 text-white'
                    : 'bg-white text-neutral-500 border border-neutral-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Coffee grid */}
        <div className="mt-5 grid grid-cols-2 gap-4 pb-4">
          {coffees.map((coffee) => (
            <button
              key={coffee.id}
              onClick={() => onSelectCoffee(coffee)}
              className="text-left bg-white rounded-2xl p-3 shadow-card"
            >
              <div className="relative">
                <img
                  src={coffee.image}
                  alt={coffee.name}
                  className="w-full h-28 object-cover rounded-xl"
                />
                <span className="absolute top-2 right-2 flex items-center gap-1 bg-black/40 text-white text-[11px] font-semibold px-1.5 py-0.5 rounded-md">
                  <Star size={10} className="fill-amber-400 text-amber-400" />
                  {coffee.rating}
                </span>
              </div>
              <h3 className="mt-2 font-bold text-ink-900 text-sm truncate">{coffee.name}</h3>
              <p className="text-neutral-400 text-xs">{coffee.subtitle}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-extrabold text-ink-900 text-sm">
                  $ {coffee.price.toFixed(2)}
                </span>
                <span
                  role="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToBag(coffee);
                  }}
                  className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center"
                  aria-label={`Add ${coffee.name} to bag`}
                >
                  <Plus size={16} className="text-white" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <BottomNav active="home" onChange={() => {}} bagCount={bagCount} />
    </div>
  );
}