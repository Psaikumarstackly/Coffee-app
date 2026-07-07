import { Wifi, BatteryFull } from 'lucide-react';

/**
 * Static status bar used at the top of every screen to match the
 * Figma mock (9:41 / signal / wifi / battery). Purely decorative.
 */
export default function StatusBar({ dark = false }) {
  const color = dark ? 'text-white' : 'text-ink-900';

  return (
    <div className={`flex items-center justify-between px-6 pt-3 pb-2 text-[15px] font-semibold ${color}`}>
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <div className="flex items-end gap-[2px]" aria-hidden="true">
          {[4, 6, 8, 10].map((h, i) => (
            <span
              key={i}
              className={`w-[3px] rounded-sm ${dark ? 'bg-white' : 'bg-ink-900'}`}
              style={{ height: h }}
            />
          ))}
        </div>
        <Wifi size={16} strokeWidth={2.5} />
        <BatteryFull size={20} strokeWidth={1.5} />
      </div>
    </div>
  );
}
