import StatusBar from './StatusBar.jsx';
import OnboarCding from '../assets/Onboarding.png'

export default function Onboarding({ onGetStarted }) {
  function handleGetStarted() {
    // Defensive: ensure scroll is reset before navigating to Home,
    // in case any residual scroll position exists on window/document.
    window.scrollTo(0, 0);
    onGetStarted();
  }

  return (
    <div className="relative h-full w-full bg-ink-900 flex flex-col overflow-hidden">
      <StatusBar dark />

      {/* Hero image */}
      <div className="relative flex-1">
        <img
          src={`${OnboarCding}`}
          alt="Steaming cup of coffee surrounded by roasted beans"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />
      </div>

      {/* Copy + CTA */}
      <div className="relative px-7 pb-10 pt-2 text-center">
        <h1 className="text-white text-[32px] leading-[1.15] font-extrabold">
          Fall in Love with Coffee in Blissful Delight!
        </h1>
        <p className="mt-3 text-neutral-400 text-[15px] leading-relaxed">
          Welcome to our cozy coffee corner, where every cup is a delightful for you.
        </p>

        <button
          onClick={handleGetStarted}
          className="mt-7 w-full rounded-2xl bg-brand-500 py-4 text-white font-semibold text-[16px] active:bg-brand-600 transition-colors"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}