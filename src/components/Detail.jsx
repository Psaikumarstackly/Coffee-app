import { useRef, useLayoutEffect, useState } from 'react';
import { ChevronLeft, Heart, Star, Truck, Coffee, Package } from 'lucide-react';
import StatusBar from './StatusBar.jsx';
import { sizePriceModifier } from '../data/coffees.js';

const SIZES = ['S', 'M', 'L'];

export default function Detail({ coffee, onBack, onBuyNow }) {
  const [size, setSize] = useState('M');
  const [liked, setLiked] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const scrollRef = useRef(null);

  useLayoutEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    window.scrollTo(0, 0);
  }, [coffee]);

  const price = coffee.price + sizePriceModifier[size];

  return (
    <div className="h-full w-full flex flex-col bg-cream">
      <StatusBar />

      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-2 pb-1">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-white shadow-card flex items-center justify-center"
          aria-label="Back"
        >
          <ChevronLeft size={20} className="text-ink-900" />
        </button>
        <h1 className="font-bold text-ink-900 text-base">Detail</h1>
        <button
          onClick={() => setLiked((v) => !v)}
          className="w-9 h-9 rounded-full bg-white shadow-card flex items-center justify-center"
          aria-label="Save to favorites"
        >
          <Heart
            size={20}
            className={liked ? 'text-brand-500' : 'text-ink-900'}
            fill={liked ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar px-6">
        {/* Product image */}
        <div className="mt-2 rounded-2xl overflow-hidden h-56">
          <img
            src={coffee.detailImage}
            alt={coffee.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title row */}
        <div className="mt-4 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-ink-900">{coffee.name}</h2>
            <p className="text-neutral-400 text-sm">Ice/Hot</p>
          </div>
          <div className="flex gap-2">
            {[Truck, Coffee, Package].map((Icon, i) => (
              <span
                key={i}
                className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center"
              >
                <Icon size={18} className="text-brand-500" />
              </span>
            ))}
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1">
          <Star size={16} className="fill-amber-400 text-amber-400" />
          <span className="font-bold text-ink-900 text-sm">{coffee.rating}</span>
          <span className="text-neutral-400 text-sm">({coffee.reviews})</span>
        </div>

        <hr className="my-4 border-neutral-200" />

        {/* Description */}
        <h3 className="font-bold text-ink-900">Description</h3>
        <p className={`mt-2 text-neutral-500 text-sm leading-relaxed ${expanded ? '' : 'text-clamp-2'}`}>
          {coffee.description}{' '}
          <button
            onClick={() => setExpanded((v) => !v)}
            className="text-brand-500 font-semibold"
          >
            {expanded ? 'Show less' : 'Read More'}
          </button>
        </p>

        {/* Size */}
        <h3 className="mt-5 font-bold text-ink-900">Size</h3>
        <div className="mt-2 flex gap-3 pb-4">
          {SIZES.map((s) => {
            const isActive = s === size;
            return (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`flex-1 py-3 rounded-xl border text-sm font-bold transition-colors ${
                  isActive
                    ? 'border-brand-500 bg-brand-50 text-brand-500'
                    : 'border-neutral-200 text-neutral-400'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sticky footer */}
      <div className="px-6 py-4 bg-white border-t border-neutral-100 flex items-center gap-4">
        <div>
          <p className="text-neutral-400 text-xs">Price</p>
          <p className="text-brand-500 font-extrabold text-lg">$ {price.toFixed(2)}</p>
        </div>
        <button
          onClick={() => onBuyNow({ coffee, size, price })}
          className="flex-1 rounded-2xl bg-brand-500 py-4 text-white font-bold active:bg-brand-600 transition-colors"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}