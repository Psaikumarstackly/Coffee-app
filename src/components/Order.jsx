import { useRef, useLayoutEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Pencil,
  FileText,
  Minus,
  Plus,
  BadgePercent,
  Wallet,
} from 'lucide-react';
import StatusBar from './StatusBar.jsx';

const DELIVERY_FEE_ORIGINAL = 2.0;
const DELIVERY_FEE_DISCOUNTED = 1.0;

export default function Order({ order, onBack, onPlaceOrder }) {
  const [fulfillment, setFulfillment] = useState('Deliver');
  const [qty, setQty] = useState(1);
  const scrollRef = useRef(null);

  useLayoutEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    window.scrollTo(0, 0);
  }, []);

  const { coffee, price } = order;
  const itemTotal = price * qty;
  const total = itemTotal + DELIVERY_FEE_DISCOUNTED;

  return (
    <div className="h-full w-full flex flex-col bg-white">
      <StatusBar />

      <div className="flex items-center justify-between px-6 pt-2 pb-3">
        <button onClick={onBack} aria-label="Back">
          <ChevronLeft size={24} className="text-ink-900" />
        </button>
        <h1 className="font-bold text-ink-900 text-base">Order</h1>
        <div className="w-6" />
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar px-6">
        {/* Deliver / Pick up toggle */}
        <div className="grid grid-cols-2 bg-neutral-100 rounded-xl p-1">
          {['Deliver', 'Pick Up'].map((mode) => (
            <button
              key={mode}
              onClick={() => setFulfillment(mode)}
              className={`py-3 rounded-lg text-sm font-bold transition-colors ${
                fulfillment === mode ? 'bg-brand-500 text-white' : 'text-neutral-500'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        {/* Address */}
        <h3 className="mt-5 font-bold text-ink-900">Delivery Address</h3>
        <p className="mt-1 font-extrabold text-ink-900">Jl. Kpg Sutoyo</p>
        <p className="text-neutral-400 text-sm">Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.</p>

        <div className="mt-3 flex gap-3">
          <button className="flex items-center gap-1.5 border border-neutral-200 rounded-full px-4 py-2 text-sm font-semibold text-ink-900">
            <Pencil size={14} /> Edit Address
          </button>
          <button className="flex items-center gap-1.5 border border-neutral-200 rounded-full px-4 py-2 text-sm font-semibold text-ink-900">
            <FileText size={14} /> Add Note
          </button>
        </div>

        <hr className="my-5 border-neutral-100" />

        {/* Item */}
        <div className="flex items-center gap-3">
          <img
            src={coffee.detailImage}
            alt={coffee.name}
            className="w-14 h-14 rounded-xl object-cover"
          />
          <div className="flex-1">
            <p className="font-bold text-ink-900">{coffee.name}</p>
            <p className="text-neutral-400 text-sm">{coffee.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-7 h-7 rounded-full border border-neutral-200 flex items-center justify-center"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span className="font-bold text-ink-900 w-4 text-center">{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="w-7 h-7 rounded-full border border-neutral-200 flex items-center justify-center"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Discount */}
        <button className="mt-5 w-full flex items-center justify-between rounded-xl border border-neutral-200 px-4 py-3">
          <span className="flex items-center gap-2 font-semibold text-ink-900 text-sm">
            <BadgePercent size={18} className="text-brand-500" />
            1 Discount is Applies
          </span>
          <ChevronRight size={18} className="text-neutral-400" />
        </button>

        {/* Payment summary */}
        <h3 className="mt-5 font-bold text-ink-900">Payment Summary</h3>
        <div className="mt-2 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-500">Price</span>
            <span className="font-bold text-ink-900">$ {itemTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Delivery Fee</span>
            <span className="font-bold text-ink-900">
              <span className="line-through text-neutral-400 mr-2">
                ${DELIVERY_FEE_ORIGINAL.toFixed(1)}
              </span>
              ${DELIVERY_FEE_DISCOUNTED.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky footer */}
      <div className="px-6 py-4 bg-white border-t border-neutral-100">
        <button className="w-full flex items-center justify-between rounded-xl border border-neutral-200 px-4 py-3 mb-3">
          <span className="flex items-center gap-2 font-semibold text-ink-900 text-sm">
            <Wallet size={18} className="text-brand-500" />
            <span className="flex flex-col items-start leading-tight">
              Cash/Wallet
              <span className="text-brand-500 font-bold text-sm">$ {total.toFixed(2)}</span>
            </span>
          </span>
          <ChevronDown size={18} className="text-neutral-400" />
        </button>
        <button
          onClick={() => onPlaceOrder({ ...order, qty, total })}
          className="w-full rounded-2xl bg-brand-500 py-4 text-white font-bold active:bg-brand-600 transition-colors"
        >
          Order
        </button>
      </div>
    </div>
  );
}