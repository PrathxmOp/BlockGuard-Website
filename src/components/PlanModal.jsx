export function PlanModal({ isOpen, onClose, plan }) {
  if (!isOpen || !plan) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/40 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-md overflow-hidden rounded-lg bg-surface border border-outline-variant/50 shadow-xl p-6 md:p-8 text-center sm:text-left flex flex-col items-center sm:items-start"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0 focus:outline-none"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        {/* Plan Header */}
        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold font-sans uppercase tracking-wider mb-4 border border-primary/20">
          Selected Plan
        </span>
        <h3 className="font-serif text-2xl md:text-3xl font-bold text-on-surface mb-1">
          {plan.title}
        </h3>
        <div className="font-sans text-3xl font-bold text-primary mb-6">
          {plan.price}
          {plan.period && <span className="text-on-surface-variant text-sm font-normal">{plan.period}</span>}
        </div>

        {/* Description */}
        <p className="text-on-surface-variant text-sm md:text-base leading-relaxed mb-6 font-sans">
          {plan.description}
        </p>

        {/* Privacy Note Box */}
        <div className="w-full bg-surface-variant/40 rounded-sm p-4 border border-outline-variant/20 mb-6 text-left">
          <h4 className="font-serif text-xs md:text-sm font-bold text-on-surface mb-2 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-base">security</span> Privacy First Activation
          </h4>
          <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
            To keep your networks 100% anonymous, we do not require account registration or email tracking. Subscriptions are issued securely and privately via Signal.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full justify-end">
          <button 
            onClick={onClose}
            className="btn-ghost font-medium px-5 py-2.5 rounded-sm active:scale-95 transition-all text-sm w-full sm:w-auto cursor-pointer focus:outline-none"
          >
            Go Back
          </button>
          <a 
            href="https://signal.me/#eu/5hn89XV1PsUQlPRc0WhEoUEh197WioxzFJj-CTXOGe1Boymy0-FCub3zwWXa_L3a" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-primary text-white font-medium px-5 py-2.5 rounded-sm hover:bg-primary-dark active:scale-95 transition-all flex items-center justify-center gap-2 text-sm w-full sm:w-auto cursor-pointer text-center"
          >
            Chat on Signal <span className="material-symbols-outlined text-base">chat</span>
          </a>
        </div>
      </div>
    </div>
  )
}
