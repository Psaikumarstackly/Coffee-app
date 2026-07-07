import { Home, Heart, ShoppingBag, Bell } from 'lucide-react';

const TABS = [
  { key: 'home', icon: Home },
  { key: 'favorites', icon: Heart },
  { key: 'bag', icon: ShoppingBag },
  { key: 'notifications', icon: Bell },
];

export default function BottomNav({ active, onChange, bagCount = 0 }) {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-white shadow-nav border-t border-black/5">
      {TABS.map(({ key, icon: Icon }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className="relative flex flex-col items-center"
            aria-label={key}
            aria-current={isActive}
          >
            <Icon
              size={24}
              strokeWidth={2}
              className={isActive ? 'text-brand-500' : 'text-neutral-300'}
              fill={isActive && key === 'home' ? 'currentColor' : 'none'}
            />
            {key === 'bag' && bagCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-brand-500 text-white text-[10px] font-bold flex items-center justify-center">
                {bagCount}
              </span>
            )}
            {isActive && <span className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-500" />}
          </button>
        );
      })}
    </nav>
  );
}
