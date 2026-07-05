export function Support({ navigateTo }) {
  const channels = [
    {
      icon: 'mail',
      title: 'Email',
      description: 'For licensing, billing, or any formal enquiry. We typically respond within 24 hours.',
      label: 'PrathxmOp@proton.me',
      href: 'mailto:PrathxmOp@proton.me',
      cta: 'Send Email',
    },
    {
      icon: 'chat_bubble',
      title: 'Signal',
      description: 'Fastest way to reach us. End-to-end encrypted — ideal for sensitive issues or license activation.',
      label: 'Message on Signal',
      href: 'https://signal.me/#eu/5hn89XV1PsUQlPRc0WhEoUEh197WioxzFJj-CTXOGe1Boymy0-FCub3zwWXa_L3a',
      cta: 'Open Signal',
    },
    {
      icon: 'send',
      title: 'Telegram',
      description: 'Quick questions, feature requests, or general discussion. Join the community channel.',
      label: '@PrathxmOp',
      href: 'https://telegram.me/PrathxmOp',
      cta: 'Open Telegram',
    },
  ]

  const faqs = [
    {
      q: 'BlockGuard is running but my browser still shows ads.',
      a: 'Your browser may be using its own DNS-over-HTTPS (DoH), bypassing the system resolver. Disable DoH in your browser security settings (chrome://settings/security or brave://settings/security) and restart the browser.',
    },
    {
      q: 'How do I activate my license key?',
      a: 'Run sudo blockguard license activate <your-key> in your terminal. If you encounter an error, ensure BlockGuard is running (sudo blockguard start) and that you have an active internet connection.',
    },
    {
      q: 'DNS stopped working after I stopped BlockGuard.',
      a: 'BlockGuard includes an auto-recovery daemon that restores your original DNS settings when stopped. If DNS is still broken, run sudo blockguard stop — this forces a full DNS rollback to your system defaults.',
    },
    {
      q: 'How do I update BlockGuard or its filter lists?',
      a: 'To update filter rules, run sudo blockguard filters update. To upgrade BlockGuard itself to the latest release, run sudo blockguard update.',
    },
    {
      q: 'Can I whitelist a domain that BlockGuard is incorrectly blocking?',
      a: 'Yes. Run sudo blockguard whitelist add example.com to permanently allow a domain. Use sudo blockguard whitelist list to view your current allowlist.',
    },
  ]

  return (
    <section className="max-w-container-max mx-auto px-4 md:px-8 py-8 md:py-16 w-full flex flex-col items-center sm:items-start animate-fade-in">
      <button
        onClick={() => navigateTo('home')}
        className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors font-sans text-sm mb-8 cursor-pointer focus:outline-none bg-transparent border-none p-0"
      >
        <span className="material-symbols-outlined text-base">arrow_back</span> Back to Home
      </button>

      {/* Header */}
      <div className="w-full text-center sm:text-left mb-14">
        <h1 className="font-serif text-[32px] sm:text-[40px] text-on-surface font-bold mb-4">Support</h1>
        <p className="font-sans text-[16px] sm:text-[18px] text-on-surface-variant max-w-2xl leading-relaxed">
          Having trouble, or just have a question? Reach out through any of the channels below — we're here to help.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full mb-20">
        {channels.map((ch) => (
          <a
            key={ch.title}
            href={ch.href}
            target={ch.href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="group flex flex-col gap-4 p-6 rounded-md border border-outline-variant/25 bg-surface hover:border-primary/40 hover:shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.08)] transition-all duration-300 cursor-pointer no-underline"
          >
            <div className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-[26px] text-primary group-hover:scale-110 transition-transform duration-200"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {ch.icon}
              </span>
              <h2 className="font-sans text-[17px] font-semibold text-on-surface">{ch.title}</h2>
            </div>
            <p className="font-sans text-sm text-on-surface-variant leading-relaxed flex-1">{ch.description}</p>
            <div className="flex items-center justify-between mt-1">
              <span className="font-mono text-xs text-on-surface-variant/70 truncate">{ch.label}</span>
              <span className="flex items-center gap-1 font-sans text-xs font-semibold text-primary group-hover:gap-2 transition-all duration-200 whitespace-nowrap ml-3">
                {ch.cta}
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="w-full">
        <h2 className="font-serif text-[24px] sm:text-[28px] text-on-surface font-bold mb-8 text-center sm:text-left">
          Common Questions
        </h2>
        <div className="flex flex-col gap-4 max-w-3xl">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="p-5 rounded-md border border-outline-variant/20 bg-surface-variant/10 text-left"
            >
              <h3 className="font-sans text-[15px] font-semibold text-on-surface mb-2 flex items-start gap-2">
                <span
                  className="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  help
                </span>
                {faq.q}
              </h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed pl-7">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 w-full max-w-3xl p-8 rounded-md border border-outline-variant/25 bg-surface text-center flex flex-col items-center gap-4">
        <span
          className="material-symbols-outlined text-[36px] text-primary"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          support_agent
        </span>
        <h3 className="font-serif text-[22px] font-bold text-on-surface">Still stuck?</h3>
        <p className="font-sans text-sm text-on-surface-variant max-w-md leading-relaxed">
          If you couldn't find what you're looking for, shoot us a message on Signal. It's the fastest way to get a response and we keep all communication private.
        </p>
        <a
          href="https://signal.me/#eu/5hn89XV1PsUQlPRc0WhEoUEh197WioxzFJj-CTXOGe1Boymy0-FCub3zwWXa_L3a"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-sm font-sans font-medium text-sm hover:bg-primary-dark transition-all active:scale-95 no-underline"
        >
          <span className="material-symbols-outlined text-base">chat</span>
          Chat on Signal
        </a>
      </div>
    </section>
  )
}
