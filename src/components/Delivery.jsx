import { useLayoutEffect } from 'react';
import { ChevronLeft, LocateFixed, Phone, Bike } from 'lucide-react';

const STEPS = ['Order Placed', 'Preparing', 'On the way', 'Delivered'];

export default function Delivery({ order, onBack }) {
  const completedSteps = 3; // "Delivered your order" is the active/last completed step

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="h-full w-full flex flex-col bg-white">
      {/* Map area */}
      <div className="relative h-[58%] bg-[#EDEBE8] overflow-hidden">
        <StylizedMap />

        <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-5">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center"
            aria-label="Back"
          >
            <ChevronLeft size={20} className="text-ink-900" />
          </button>
          <button
            className="w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center"
            aria-label="Center map"
          >
            <LocateFixed size={18} className="text-ink-900" />
          </button>
        </div>
      </div>

      {/* Bottom sheet */}
      <div className="flex-1 -mt-6 rounded-t-[28px] bg-white px-6 pt-3 pb-6 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] flex flex-col">
        <div className="mx-auto h-1.5 w-12 rounded-full bg-neutral-200" />

        <h2 className="mt-4 text-center text-xl font-extrabold text-ink-900">
          10 minutes left
        </h2>
        <p className="text-center text-neutral-400 text-sm">
          Delivery to <span className="font-semibold text-ink-900">Jl. Kpg Sutoyo</span>
        </p>

        {/* Progress bar */}
        <div className="mt-4 flex gap-1.5">
          {STEPS.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full ${
                i < completedSteps ? 'bg-emerald-500' : 'bg-neutral-200'
              }`}
            />
          ))}
        </div>

        {/* Status card */}
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-brand-50 p-4">
          <span className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
            <Bike size={20} className="text-brand-500" />
          </span>
          <div>
            <p className="font-bold text-ink-900 text-sm">Delivered your order</p>
            <p className="text-neutral-500 text-xs leading-relaxed">
              We will deliver your goods to you in the shortest possible time.
            </p>
          </div>
        </div>

        {/* Courier */}
        <div className="mt-5 flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop"
            alt="Courier portrait"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="font-bold text-ink-900">Brooklyn Simmons</p>
            <p className="text-neutral-400 text-sm">Personal Courier</p>
          </div>
          <button
            className="w-11 h-11 rounded-full bg-brand-50 flex items-center justify-center"
            aria-label="Call courier"
          >
            <Phone size={18} className="text-brand-500" />
          </button>
        </div>

        {order?.coffee && (
          <p className="mt-4 text-center text-xs text-neutral-400">
            {order.qty} × {order.coffee.name} · Total ${order.total?.toFixed(2)}
          </p>
        )}
      </div>
    </div>
  );
}

/** Stylized street-grid map with labeled roads, delivery route, pin, and courier marker. */
function StylizedMap() {
  return (
    <svg viewBox="0 0 400 480" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="480" fill="#EDEBE8" />

      {/* vertical streets */}
      {[40, 100, 160, 220, 280, 340].map((x) => (
        <rect key={`v-${x}`} x={x} y="0" width="6" height="480" fill="#FFFFFF" />
      ))}
      {/* horizontal streets */}
      {[60, 130, 200, 270, 340, 400].map((y) => (
        <rect key={`h-${y}`} x="0" y={y} width="400" height="6" fill="#FFFFFF" />
      ))}
      {/* main avenue (diagonal-ish wide road) */}
      <rect x="250" y="0" width="16" height="480" fill="#FFFFFF" />

      {/* street labels */}
      <g fontFamily="sans-serif" fill="#B5B0AA" fontSize="10" fontWeight="600">
        <text x="46" y="40" transform="rotate(-90 46 40)">97th St</text>
        <text x="106" y="40" transform="rotate(-90 106 40)">96th St</text>
        <text x="166" y="40" transform="rotate(-90 166 40)">95th St</text>
        <text x="300" y="50">2nd Ave</text>
        <text x="300" y="330">3rd Ave</text>
        <text x="70" y="215">86th Street</text>
        <text x="70" y="360">86th St</text>
        <text x="46" y="280" transform="rotate(-90 46 280)">88th Street</text>
        <text x="10" y="330" transform="rotate(-90 10 330)">85th Street</text>
        <text x="228" y="300" transform="rotate(-90 228 300)">19th Avenue</text>
        <text x="270" y="420" transform="rotate(-90 270 420)">Jawaharlal Nehru Road</text>
        <text x="90" y="245" fontSize="9">Nirmala Girls HSS</text>
      </g>

      {/* delivery route path */}
      <polyline
        points="150,180 150,130 260,130 260,290"
        fill="none"
        stroke="#C17F52"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* destination pin */}
      <g transform="translate(150,180)">
        <path
          d="M0,-22 C11,-22 20,-13 20,-2 C20,14 0,30 0,30 C0,30 -20,14 -20,-2 C-20,-13 -11,-22 0,-22 Z"
          fill="#C17F52"
        />
        <circle cx="0" cy="-2" r="7" fill="#FFFFFF" />
      </g>

      {/* courier marker (photo bubble) */}
      <g transform="translate(260,295)">
        <circle r="16" fill="#FFFFFF" stroke="#C17F52" strokeWidth="3" />
        <circle r="11" fill="#EADFD3" />
        <text y="4" textAnchor="middle" fontSize="12">🛵</text>
      </g>
    </svg>
  );
}